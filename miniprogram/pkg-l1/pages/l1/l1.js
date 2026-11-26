const LESSONS = [
    { word:"apple seeds",    ipa:"/ˈæpl siːdz/",    cn:"苹果籽",     fruit:"🍎",    scale:.82, color:"#E5484D", ink:"#C0272D", anim:"drop",    fx:["🌰","✨","🍎"] },
    { word:"start",          ipa:"/stɑːrt/",        cn:"开始",       fruit:"🌱",    scale:.62, color:"#B0733C", ink:"#7E4E22", anim:"sprout",  fx:["✨","🌱","💫"] },
    { word:"sprout",         ipa:"/spraʊt/",        cn:"发芽；嫩芽", fruit:"🌱",    scale:.78, color:"#7CB342", ink:"#4E7A22", anim:"sprout",  fx:["🌱","✨","💚"] },
    { word:"tiny",           ipa:"/ˈtaɪni/",        cn:"微小的",     fruit:"🌱",    scale:.46, color:"#A5CE4E", ink:"#5F7A1C", anim:"pop",     fx:["✨","💫"] },
    { word:"sapling",        ipa:"/ˈsæplɪŋ/",       cn:"树苗",       fruit:"🪴",    scale:.88, color:"#4CAF50", ink:"#2E7D32", anim:"sway",    fx:["🌿","✨","💚"] },
    { word:"young and thin", ipa:"/jʌŋ ənd θɪn/",   cn:"幼小纤细",   fruit:"🌿",    scale:.82, color:"#66BB6A", ink:"#357A38", anim:"sway",    fx:["🌿","🍃","✨"] },
    { word:"tall and strong",ipa:"/tɔːl ənd strɔːŋ/",cn:"高大强壮",  fruit:"🌳",    scale:1,   color:"#2E7D32", ink:"#1B5E20", anim:"grow",    fx:["✨","🌳","💪"] },
    { word:"lots of leaves", ipa:"/lɑːts əv liːvz/",cn:"许多叶子",   fruit:"🍃🍃🍃", chip:"🍃", scale:.62, color:"#43A047", ink:"#2E6E32", anim:"sway",    fx:["🍃","🌿","✨"] },
    { word:"pretty",         ipa:"/ˈprɪti/",        cn:"漂亮的",     fruit:"🌸",    scale:.92, color:"#EC6BA8", ink:"#B93B7A", anim:"bloom",   fx:["🌸","💕","✨"] },
    { word:"soil",           ipa:"/sɔɪl/",          cn:"土壤",       fruit:"🟤",    scale:.78, color:"#9C6B45", ink:"#6E4728", anim:"drop",    fx:["💧","✨","🟤"] },
    { word:"alive",          ipa:"/əˈlaɪv/",        cn:"有生命的",   fruit:"💚",    scale:.92, color:"#00897B", ink:"#00695C", anim:"beat",    fx:["💚","✨","💫"] },
    { word:"sunshine",       ipa:"/ˈsʌnʃaɪn/",      cn:"阳光",       fruit:"☀️",    scale:1,   color:"#F5B301", ink:"#9A6B00", anim:"shine",   fx:["☀️","✨","🌟"] },
    { word:"breathe",        ipa:"/briːð/",         cn:"呼吸",       fruit:"💨",    scale:.92, color:"#4FA8D8", ink:"#256E9C", anim:"breathe", fx:["💨","✨","🌬️"] }
  ];

const AUDIO_BASE = "/pkg-l1/audio/l1/";
const AUDIO_DIR = wx.env.USER_DATA_PATH + "/audio-l1-v1";

function audioSlug(word) {
  return word.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

function audioPath(word) {
  return AUDIO_BASE + audioSlug(word) + ".mp3";
}

function hexA(hex, a) {
  let h = hex.replace("#", "");
  if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
  const n = parseInt(h, 16);
  return "rgba(" + ((n >> 16) & 255) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + a + ")";
}

Page({
  data: {
    lessons: LESSONS,
    idx: 0,
    word: "",
    ipa: "",
    cn: "",
    art: "",
    small: "",
    smallLabel: "",
    prog: "",
    accent: "#8A7ABF",
    accentDeep: "#5B4E8C",
    accentSoft: "rgba(138,122,191,0.16)",
    scale: 1,
    animClass: "",
    smallAnimClass: "",
    cardClass: "",
    fxItems: [],
    autoAll: false,
    coached: false,
    started: false
  },

  onLoad() {
    const audio = wx.createInnerAudioContext();
    audio.onEnded(() => this.onAudioEnded());
    audio.onError((err) => console.error("audio error:", err));
    this.audio = audio;
    this.wordActive = false;
    this.localAudio = {};
    this.pendingWord = null;
    this.prepareAudio();
    this.show(0, false);
  },

  onHide() {
    this.stopAll();
  },

  onUnload() {
    this.stopAll();
    clearTimeout(this.fxTimer);
    if (this.audio) {
      this.audio.destroy();
      this.audio = null;
    }
  },

  /* ── 音频 ─────────────────────────────────────── */
  stopAudio() {
    if (!this.audio) return;
    try { this.audio.stop(); } catch (e) {}
  },

  /* InnerAudioContext 直接播代码包路径在真机上不可靠（iOS 尤甚），
     先把包内 mp3 复制到用户目录，再按本地文件路径播放 */
  prepareAudio() {
    const fs = wx.getFileSystemManager();
    fs.mkdir({ dirPath: AUDIO_DIR, recursive: true, fail: () => {} });

    this.data.lessons.forEach((L) => {
      const word = L.word;
      const dest = AUDIO_DIR + "/" + audioSlug(word) + ".mp3";
      fs.access({
        path: dest,
        success: () => this.readyAudio(word, dest),
        fail: () => {
          fs.readFile({
            filePath: audioPath(word),
            success: (res) => {
              fs.writeFile({
                filePath: dest,
                data: res.data,
                success: () => this.readyAudio(word, dest),
                fail: (err) => {
                  console.error("audio write fail:", word, err);
                  this.readyAudio(word, audioPath(word));
                }
              });
            },
            fail: (err) => {
              console.error("audio read fail:", word, err);
              this.readyAudio(word, audioPath(word));
            }
          });
        }
      });
    });
  },

  readyAudio(word, path) {
    this.localAudio[word] = path;
    if (this.pendingWord !== word) return;
    this.pendingWord = null;
    if (!this.wordActive) return;
    if (word !== this.data.lessons[this.idx].word) return;
    this.audio.src = path;
    this.audio.play();
  },

  stopAll() {
    this.wordActive = false;
    clearTimeout(this.autoTimer);
    this.stopAudio();
  },

  readWord() {
    const L = this.data.lessons[this.idx];
    this.stopAudio();
    this.wordActive = true;

    /* 重放动画：先清空类名，等视图更新后再加回来 */
    this.setData({ animClass: "", smallAnimClass: "" }, () => {
      this.setData({
        animClass: "anim-" + L.anim,
        smallAnimClass: (L.anim === "grow" && L.small) ? "anim-shrink" : ""
      });
    });
    this.spawnFx(L.fx);

    if (!this.audio) return;
    const src = this.localAudio[L.word];
    if (src) {
      this.audio.src = src;
      this.audio.play();
    } else {
      /* 首次打开时音频还在复制，准备好后再播 */
      this.pendingWord = L.word;
    }
  },

  onAudioEnded() {
    if (!this.wordActive) return;
    this.wordActive = false;
    if (!this.data.autoAll) return;

    this.autoTimer = setTimeout(() => {
      if (!this.data.autoAll || this.wordActive) return;
      const n = this.data.lessons.length;
      const next = (this.idx + 1) % n;
      if (next === 0) this.setAuto(false);
      this.show(next, true);
    }, 700);
  },

  /* ── 动画 ─────────────────────────────────────── */
  spawnFx(list) {
    if (!list || !list.length) return;
    clearTimeout(this.fxTimer);

    const items = [];
    const base = Date.now();
    for (let i = 0; i < 7; i++) {
      items.push({
        id: base + "-" + i,
        char: list[i % list.length],
        dx: Math.round(Math.random() * 220 - 110),
        dy: Math.round(-60 - Math.random() * 110),
        rot: Math.round(Math.random() * 80 - 40),
        size: Math.round(17 + Math.random() * 13),
        delay: i * 85
      });
    }
    this.setData({ fxItems: items });
    this.fxTimer = setTimeout(() => this.setData({ fxItems: [] }), 1600);
  },

  /* ── 切换单词 ─────────────────────────────────── */
  show(i, autoplay) {
    this.stopAll();
    if (this.data.started) this.dismissCoach();

    const n = this.data.lessons.length;
    const idx = ((i % n) + n) % n;
    const L = this.data.lessons[idx];
    this.idx = idx;

    this.setData({
      started: true,
      idx,
      word: L.word,
      ipa: L.ipa,
      cn: L.cn,
      art: L.art || L.fruit || L.chip || "",
      small: L.small || "",
      smallLabel: L.smallLabel || "",
      prog: (idx + 1) + " / " + n,
      accent: L.color,
      accentDeep: L.ink,
      accentSoft: hexA(L.color, 0.16),
      scale: L.scale || 1,
      animClass: "",
      smallAnimClass: "",
      cardClass: "",
      fxItems: []
    }, () => {
      this.setData({
        animClass: "anim-" + L.anim,
        smallAnimClass: (L.anim === "grow" && L.small) ? "anim-shrink" : "",
        cardClass: "enter"
      });
      this.spawnFx(L.fx);
    });

    if (autoplay) this.readWord();
  },

  /* ── 交互 ─────────────────────────────────────── */
  dismissCoach() {
    if (this.data.coached) return;
    this.setData({ coached: true });
  },

  setAuto(v) {
    this.setData({ autoAll: v });
  },

  onChip(e) {
    this.dismissCoach();
    this.show(Number(e.currentTarget.dataset.i), true);
  },

  onPlay() {
    this.dismissCoach();
    this.readWord();
  },

  onPrev() {
    this.dismissCoach();
    this.show(this.idx - 1, true);
  },

  onNext() {
    this.dismissCoach();
    this.show(this.idx + 1, true);
  },

  onAuto() {
    this.dismissCoach();
    const v = !this.data.autoAll;
    this.setAuto(v);
    if (v) this.readWord();
    else this.stopAll();
  }
});
