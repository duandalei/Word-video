const LESSONS = [
    { word:"pet",                ipa:"/pet/",                  cn:"抚摸；宠物",   art:"🐈",  scale:1,    color:"#E86A8A", ink:"#B32862", anim:"pounce", fx:["💗","🐾","✨"] },
    { word:"yarn",               ipa:"/jɑːrn/",                cn:"毛线球",       art:"🧶",  scale:1,    color:"#F2764B", ink:"#B4421C", anim:"bat",    fx:["🧶","🐾","✨"] },
    { word:"fast and quick",     ipa:"/fæst ənd kwɪk/",        cn:"又快又敏捷",   art:"💨",  scale:1,    color:"#F5B301", ink:"#9A6B00", anim:"zoom",   fx:["💨","🐾","✨"], small:"🐈", smallLabel:"kitty" },
    { word:"soft kitty",         ipa:"/sɔːft ˈkɪti/",          cn:"柔软的猫咪",   art:"☁️",  scale:1,    color:"#4FA8D8", ink:"#256E9C", anim:"squish", fx:["☁️","💗","✨"], small:"🐱", smallLabel:"kitty" },
    { word:"little ball of fur", ipa:"/ˈlɪtl bɔːl əv fɜːr/",   cn:"小毛球",       art:"🐈",  scale:.82,  color:"#C98A3E", ink:"#8E5A1A", anim:"roll",   fx:["🧶","✨","🐾"] },
    { word:"warm kitty",         ipa:"/wɔːrm ˈkɪti/",          cn:"温暖的猫咪",   art:"☀️",  scale:1,    color:"#F0862B", ink:"#B85408", anim:"bask",   fx:["☀️","💛","✨"], small:"🐈", smallLabel:"kitty" },
    { word:"purr",               ipa:"/pɜːr/",                 cn:"呼噜声",       art:"😽",  scale:1,    color:"#8E7BD8", ink:"#5F4CA8", anim:"purr",   fx:["💗","🎵","✨"] },
    { word:"fluffy kitty",       ipa:"/ˈflʌfi ˈkɪti/",         cn:"毛茸茸的猫咪", art:"🐈",  scale:1.02, color:"#E2568C", ink:"#B32862", anim:"fluff",  fx:["☁️","✨","💗"] },
    { word:"hungry kitty",       ipa:"/ˈhʌŋɡri ˈkɪti/",        cn:"饿了的猫咪",   art:"🐟",  scale:1,    color:"#2F9FB8", ink:"#16738A", anim:"rumble", fx:["🐟","🍽️","✨"], small:"🐈", smallLabel:"kitty" },
    { word:"naughty kitty",      ipa:"/ˈnɔːti ˈkɪti/",         cn:"淘气的猫咪",   art:"😼",  scale:1,    color:"#E5484D", ink:"#C0272D", anim:"swat",   fx:["🐾","💥","✨"] },
    { word:"quiet kitty",        ipa:"/ˈkwaɪət ˈkɪti/",        cn:"安静的猫咪",   art:"🤫",  scale:1,    color:"#6A8FD8", ink:"#4463A8", anim:"hush",   fx:["💤","✨","🌙"], small:"🐈", smallLabel:"kitty" },
    { word:"thirsty kitty",      ipa:"/ˈθɜːrsti ˈkɪti/",       cn:"渴了的猫咪",   art:"🥛",  scale:1,    color:"#2FA8E0", ink:"#16719E", anim:"lap",    fx:["💧","🥛","✨"], small:"🐈", smallLabel:"kitty" },
    { word:"tiny kitty",         ipa:"/ˈtaɪni ˈkɪti/",         cn:"小小的猫咪",   art:"🐈",  scale:.95,  color:"#5BAE9E", ink:"#2F7D6E", anim:"shrink", fx:["✨","🐾","💗"] }
  ];

const AUDIO_BASE = "/pkg-l2/audio/l2/";
const AUDIO_DIR = wx.env.USER_DATA_PATH + "/audio-l2-v1";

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
