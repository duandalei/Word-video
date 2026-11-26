const LESSONS = [
  { word: "puppy",                 ipa: "/ˈpʌpi/",                  cn: "小狗",         art: "🐶",  scale: 1,   color: "#B07E52", ink: "#7A4E28", anim: "wag",     fx: ["🦴", "✨", "🐾"], small: "🦴", smallLabel: "bone" },
  { word: "my best friend",        ipa: "/maɪ best frend/",         cn: "我最好的朋友", art: "🫂",  scale: 1,   color: "#B5648C", ink: "#7E3A60", anim: "friend",  fx: ["💛", "✨", "💫"], small: "💛", smallLabel: "heart" },
  { word: "tell me",               ipa: "/tel miː/",                cn: "告诉我",       art: "💬",  scale: 1,   color: "#5C87B8", ink: "#335C8C", anim: "tell",    fx: ["💬", "✨", "💫"] },
  { word: "play all day together", ipa: "/pleɪ ɔːl deɪ təˈɡeðər/",  cn: "一起玩一整天", art: "🎾",  scale: 1,   color: "#6FA85E", ink: "#436F34", anim: "play",    fx: ["🎾", "🐾", "✨"], small: "⚽", smallLabel: "ball" },
  { word: "happy and sweet",       ipa: "/ˈhæpi ænd swiːt/",        cn: "快乐又甜蜜",   art: "🍬",  scale: 1,   color: "#D9879E", ink: "#9C4460", anim: "sweet",   fx: ["🍬", "✨", "💗"], small: "🍬", smallLabel: "candy" },
  { word: "got",                   ipa: "/ɡɑːt/",                   cn: "得到",         art: "🎁",  scale: 1,   color: "#D08A3C", ink: "#8C5312", anim: "got",     fx: ["🎁", "✨", "🌟"] },
  { word: "from",                  ipa: "/frʌm/",                   cn: "来自",         art: "🏠",  scale: 1,   color: "#8A7ABF", ink: "#574A8C", anim: "from",    fx: ["🏠", "💗", "✨"] },
  { word: "parents",               ipa: "/ˈperənts/",               cn: "爸爸妈妈",     art: "👨‍👩‍👧", scale: .82, color: "#C06A5E", ink: "#8A3B30", anim: "parents", fx: ["💗", "👨‍👩‍👧", "✨"] },
  { word: "take good care of",     ipa: "/teɪk ɡʊd ker əv/",        cn: "好好照顾",     art: "🧺",  scale: 1,   color: "#A87E52", ink: "#6F4C24", anim: "care",    fx: ["🥣", "💗", "✨"], small: "🥣", smallLabel: "bowl" },
  { word: "leave",                 ipa: "/liːv/",                   cn: "离开",         art: "👋",  scale: 1,   color: "#8E8AA8", ink: "#58556F", anim: "leave",   fx: ["👋", "🍂", "✨"] },
  { word: "photo",                 ipa: "/ˈfoʊtoʊ/",                cn: "照片",         art: "📷",  scale: 1,   color: "#5F8FA8", ink: "#356073", anim: "photo",   fx: ["📷", "✨", "🌟"] },
  { word: "miss him",              ipa: "/mɪs hɪm/",                cn: "想念他",       art: "💭",  scale: 1,   color: "#8E86C4", ink: "#5B519C", anim: "miss",    fx: ["💭", "💛", "✨"], small: "💭", smallLabel: "thought" }
];

const AUDIO_BASE = "/audio/l10/";
const AUDIO_DIR = wx.env.USER_DATA_PATH + "/audio-l10-v1";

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
    this.setData({ animClass: "" }, () => {
      this.setData({ animClass: "anim-" + L.anim });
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
      art: L.art,
      small: L.small || "",
      smallLabel: L.smallLabel || "",
      prog: (idx + 1) + " / " + n,
      accent: L.color,
      accentDeep: L.ink,
      accentSoft: hexA(L.color, 0.16),
      scale: L.scale || 1,
      animClass: "",
      cardClass: "",
      fxItems: []
    }, () => {
      this.setData({
        animClass: "anim-" + L.anim,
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
