const LESSONS = [
    { word:"row",       ipa:"/roʊ/",             cn:"划（船）",       art:"🚣",  scale:1.02, color:"#2F9E8F", ink:"#176E62", anim:"row",     fx:["💧","🌊","✨"] },
    { word:"boat",      ipa:"/boʊt/",            cn:"小船",           art:"🛶",  scale:1,    color:"#D9862D", ink:"#905614", anim:"bob",     fx:["💧","🍃","✨"] },
    { word:"gently",    ipa:"/ˈdʒentli/",        cn:"轻轻地；温柔地", art:"🪶",  scale:.9,   color:"#7BAF6B", ink:"#4B7C3A", anim:"float",   fx:["🍃","💨","✨"], small:"🛶", smallLabel:"boat" },
    { word:"stream",    ipa:"/striːm/",          cn:"小溪；溪流",     art:"🌊",  scale:1,    color:"#3C9CC9", ink:"#1E6D91", anim:"flow",    fx:["💧","🌊","✨"], small:"🛶", smallLabel:"boat" },
    { word:"merrily",   ipa:"/ˈmerəli/",         cn:"欢快地",         art:"🎶",  scale:1,    color:"#E0A51F", ink:"#8D6400", anim:"bop",     fx:["🎵","🎶","✨"], small:"🛶", smallLabel:"boat" },
    { word:"dream",     ipa:"/driːm/",           cn:"梦；梦想",       art:"🌙",  scale:.95,  color:"#7C6BC9", ink:"#4E3E9E", anim:"doze",    fx:["💤","🌙","✨"], small:"🛶", smallLabel:"boat" },
    { word:"crocodile", ipa:"/ˈkrɑːkədaɪl/",     cn:"鳄鱼",           art:"🐊",  scale:1,    color:"#5F9E3F", ink:"#3B6B24", anim:"snap",    fx:["💥","💧","✨"] },
    { word:"forget",    ipa:"/fərˈɡet/",         cn:"忘记",           art:"💭",  scale:1,    color:"#9A86A8", ink:"#6B5579", anim:"fade",    fx:["❓","💭","✨"], small:"🐊", smallLabel:"crocodile" },
    { word:"scream",    ipa:"/skriːm/",          cn:"尖叫",           art:"😱",  scale:1,    color:"#E2574C", ink:"#A82E26", anim:"shriek",  fx:["❗","💥","💨"], small:"🐭", smallLabel:"mouse" },
    { word:"roar",      ipa:"/rɔːr/",            cn:"吼叫；咆哮",     art:"📢",  scale:1,    color:"#E07A2C", ink:"#9D4D0B", anim:"roar",    fx:["💥","〰️","🔥"], small:"🐊", smallLabel:"crocodile" },
    { word:"mouse",     ipa:"/maʊs/",            cn:"老鼠",           art:"🐭",  scale:.95,  color:"#8E8E93", ink:"#57575E", anim:"scurry",  fx:["🐾","✨","🌿"] },
    { word:"squeak",    ipa:"/skwiːk/",          cn:"吱吱叫",         art:"🐭",  scale:.95,  color:"#D9779A", ink:"#A03E60", anim:"squeak",  fx:["🎵","💬","❗"] },
    { word:"snake",     ipa:"/sneɪk/",           cn:"蛇",             art:"🐍",  scale:1,    color:"#3D9E62", ink:"#1F6B3C", anim:"slither", fx:["🌿","✨","💨"] },
    { word:"jungle",    ipa:"/ˈdʒʌŋɡl/",         cn:"丛林",           art:"🌴",  scale:1,    color:"#2F7D4F", ink:"#18542F", anim:"sway",    fx:["🍃","🌿","✨"] },
    { word:"owl",       ipa:"/aʊl/",             cn:"猫头鹰",         art:"🦉",  scale:1,    color:"#6B6FA8", ink:"#43477A", anim:"hoot",    fx:["🎵","🌙","✨"] },
    { word:"hare",      ipa:"/her/",             cn:"野兔",           art:"🐇",  scale:1,    color:"#B58A5E", ink:"#7F5A32", anim:"hop",     fx:["🌿","✨","💨"] },
    { word:"squirrel",  ipa:"/ˈskwɜːrəl/",       cn:"松鼠",           art:"🐿️", scale:.95,  color:"#C1683D", ink:"#8A3F1D", anim:"nibble",  fx:["🌰","🍃","✨"] }
  ];

const AUDIO_BASE = "/pkg-l6/audio/l6/";
const AUDIO_DIR = wx.env.USER_DATA_PATH + "/audio-l6-v1";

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
