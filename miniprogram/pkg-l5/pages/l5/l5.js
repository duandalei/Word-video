const LESSONS = [
    { word:"mosquito",           ipa:"/məˈskiːtoʊ/",          cn:"蚊子",             art:"🦟", scale:.92, color:"#6E8B3D", ink:"#4C6324", anim:"buzz",  fx:["〰️","💨","✨"] },
    { word:"bite",               ipa:"/baɪt/",                cn:"叮；咬",           art:"😖", scale:.95, color:"#E5484D", ink:"#B0272D", anim:"bite",  fx:["💢","🦟","✨"], small:"🦟", smallLabel:"mosquito" },
    { word:"body",               ipa:"/ˈbɑːdi/",              cn:"身体",             part:"body",     chip:"👤", color:"#4C9A7A", ink:"#2E7458", anim:"body",      fx:["✨","👤","💚"] },
    { word:"head",               ipa:"/hed/",                 cn:"头",               part:"head",     chip:"🙂", face:true, color:"#E59A2F", ink:"#9A6200", anim:"head",      fx:["✨","🙂","💫"] },
    { word:"nose",               ipa:"/noʊz/",                cn:"鼻子",             part:"nose",     chip:"👃", face:true, color:"#E2718E", ink:"#AD3D5B", anim:"nose",      fx:["✨","👃","💗"] },
    { word:"chin",               ipa:"/tʃɪn/",                cn:"下巴",             part:"chin",     chip:"😊", face:true, color:"#C9794A", ink:"#8E4B24", anim:"chin",      fx:["✨","😊","💫"] },
    { word:"shoulder",           ipa:"/ˈʃoʊldər/",            cn:"肩膀",             part:"shoulder", chip:"🤷", color:"#4F8FD8", ink:"#2A609E", anim:"shoulder",  fx:["✨","🤷","💙"] },
    { word:"arm",                ipa:"/ɑːrm/",                cn:"手臂",             part:"arm",      chip:"💪", color:"#E57A3C", ink:"#A94E18", anim:"arm",       fx:["✨","💪","💫"] },
    { word:"hand",               ipa:"/hænd/",                cn:"手",               part:"hand",     chip:"✋", color:"#D65C8E", ink:"#A33462", anim:"hand",      fx:["✨","✋","💗"] },
    { word:"knee",               ipa:"/niː/",                 cn:"膝盖",             part:"knee",     chip:"🦵", color:"#8A6ED6", ink:"#5944A4", anim:"knee",      fx:["✨","🦵","💜"] },
    { word:"feet",               ipa:"/fiːt/",                cn:"脚（复数）",       part:"feet",     chip:"🦶", color:"#2F9FB8", ink:"#16738A", anim:"feet",      fx:["✨","🦶","💧"] },
    { word:"toe",                ipa:"/toʊ/",                 cn:"脚趾",             part:"toe",      chip:"🦶", color:"#D9A227", ink:"#8F6600", anim:"toe",       fx:["✨","🦶","💛"] },
    { word:"blood",              ipa:"/blʌd/",                cn:"血",               art:"🩸", scale:.95, color:"#C62828", ink:"#981B1B", anim:"drip",  fx:["🩸","💧","✨"] },
    { word:"bottom",             ipa:"/ˈbɑːtəm/",             cn:"屁股（隐私部位）", part:"bottom",   chip:"🩲", color:"#8E5BA6", ink:"#653B7A", anim:"bottom",    fx:["✨","🛡️","💜"], back:true },
    { word:"between our legs",   ipa:"/bɪˈtwiːn aʊər leɡz/",  cn:"两腿之间（隐私部位）", part:"between", chip:"🛡️", color:"#B0455E", ink:"#832B42", anim:"between", fx:["🛡️","✨","💗"] },
    { word:"trusted adult",      ipa:"/ˈtrʌstɪd ˈædʌlt/",     cn:"可信任的成年人",   art:"🧑‍🤝‍🧑", scale:.92, color:"#3F8F6B", ink:"#256B4C", anim:"trust", fx:["💚","🤝","✨"] }
  ];

const AUDIO_BASE = "/pkg-l5/audio/l5/";
const AUDIO_DIR = wx.env.USER_DATA_PATH + "/audio-l5-v1";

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
