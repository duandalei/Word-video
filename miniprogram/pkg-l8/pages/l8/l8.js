const LESSONS = [
    { word:"work hard",                 ipa:"/wɜːrk hɑːrd/",                 cn:"努力工作",         art:"💪",            scale:1,    color:"#C1683D", ink:"#8A3F1D", anim:"work",    fx:["🌾","✨","💪"], small:"🚜", smallLabel:"tractor" },
    { word:"feed",                      ipa:"/fiːd/",                       cn:"喂养",             art:"🥣",            scale:1,    color:"#D99A2B", ink:"#8C5B0B", anim:"feed",    fx:["🌾","🐔","✨"], small:"🐔", smallLabel:"hen" },
    { word:"all the farm animals",       ipa:"/ɔːl ðə fɑːrm ˈænɪmlz/",       cn:"所有农场动物",     art:"🐄🐑🐔",        scale:.72,  color:"#6FA35A", ink:"#436B34", anim:"herd",    fx:["🐄","🐑","✨"], chip:"🐄" },
    { word:"milk the cow",               ipa:"/mɪlk ðə kaʊ/",                cn:"挤牛奶",           art:"🥛",            scale:1,    color:"#3C9CC9", ink:"#1E6D91", anim:"milk",    fx:["💧","🥛","✨"], small:"🐄", smallLabel:"cow" },
    { word:"collect the eggs",           ipa:"/kəˈlekt ði eɡz/",             cn:"捡鸡蛋",           art:"🥚",            scale:1,    color:"#D9862D", ink:"#905614", anim:"eggs",    fx:["🥚","🐔","✨"], small:"🐔", smallLabel:"hen" },
    { word:"pick the vegetables",        ipa:"/pɪk ðə ˈvedʒtəblz/",          cn:"摘蔬菜",           art:"🥬",            scale:1,    color:"#5F9E3F", ink:"#3B6B24", anim:"pick",    fx:["🥬","🧺","✨"], small:"🧺", smallLabel:"basket" },
    { word:"harvest the crop",           ipa:"/ˈhɑːrvɪst ðə krɑːp/",         cn:"收割庄稼",         art:"🌾",            scale:1,    color:"#E0A51F", ink:"#8D6400", anim:"harvest", fx:["🌾","🚜","✨"], small:"🚜", smallLabel:"tractor" },
    { word:"experience a farm's day",    ipa:"/ɪkˈspɪriəns ə fɑːrmz deɪ/",   cn:"体验农场的一天",   art:"🌅",            scale:1,    color:"#E07A2C", ink:"#9D4D0B", anim:"sunrise", fx:["🌅","🌾","✨"], small:"🚜", smallLabel:"tractor" },
    { word:"fresh milk",                 ipa:"/freʃ mɪlk/",                  cn:"鲜牛奶",           art:"🥛",            scale:1,    color:"#7C8FC9", ink:"#4A5C9C", anim:"pour",    fx:["💧","🥛","✨"] },
    { word:"a hen house",                ipa:"/ə hen haʊs/",                 cn:"鸡舍",             art:"🏠",            scale:1,    color:"#B58A5E", ink:"#7F5A32", anim:"cluck",   fx:["🐔","🥚","✨"], small:"🐔", smallLabel:"hen" },
    { word:"pumpkin",                    ipa:"/ˈpʌmpkɪn/",                  cn:"南瓜",             art:"🎃",            scale:1,    color:"#D9742B", ink:"#9B470B", anim:"squash",  fx:["🍂","✨","🌟"] },
    { word:"cabbage",                    ipa:"/ˈkæbɪdʒ/",                   cn:"卷心菜",           art:"🥬",            scale:1,    color:"#7BAF6B", ink:"#4B7C3A", anim:"leafy",   fx:["🍃","💧","✨"] },
    { word:"carrots",                    ipa:"/ˈkærəts/",                   cn:"胡萝卜",           art:"🥕",            scale:1,    color:"#E07A2C", ink:"#9D4D0B", anim:"crunch",  fx:["🥕","🍃","✨"] },
    { word:"cherry",                     ipa:"/ˈtʃeri/",                    cn:"樱桃",             art:"🍒",            scale:1,    color:"#D9779A", ink:"#A03E60", anim:"cherry",  fx:["🍒","✨","🌟"] },
    { word:"tomato",                     ipa:"/təˈmeɪtoʊ/",                 cn:"西红柿",           art:"🍅",            scale:1,    color:"#E2574C", ink:"#A82E26", anim:"squash",  fx:["🍅","💧","✨"] },
    { word:"red pepper",                 ipa:"/red ˈpepər/",                cn:"红椒",             art:"🌶️",           scale:1,    color:"#D33A2C", ink:"#8F1F16", anim:"shake",   fx:["🌶️","✨","🔥"] },
    { word:"avocado",                    ipa:"/ˌævəˈkɑːdoʊ/",               cn:"牛油果",           art:"🥑",            scale:1,    color:"#5F9E3F", ink:"#3B6B24", anim:"rock",    fx:["🥑","🍃","✨"] },
    { word:"kiwi fruit",                 ipa:"/ˈkiːwi fruːt/",              cn:"猕猴桃",           art:"🥝",            scale:1,    color:"#8FA33D", ink:"#5F6F1F", anim:"rock",    fx:["🥝","🍃","✨"] },
    { word:"celery",                     ipa:"/ˈseləri/",                   cn:"芹菜",             art:"🌿",            scale:1,    color:"#6FA35A", ink:"#436B34", anim:"leafy",   fx:["🌿","💧","✨"] },
    { word:"broccoli",                   ipa:"/ˈbrɑːkəli/",                 cn:"西兰花",           art:"🥦",            scale:1,    color:"#3D9E62", ink:"#1F6B3C", anim:"bounce",  fx:["🥦","🍃","✨"] },
    { word:"pineapple",                  ipa:"/ˈpaɪnæpl/",                  cn:"菠萝",             art:"🍍",            scale:1,    color:"#E0A51F", ink:"#8D6400", anim:"spin",    fx:["🍍","🌟","✨"] },
    { word:"corn",                       ipa:"/kɔːrn/",                     cn:"玉米",             art:"🌽",            scale:1,    color:"#E8B33A", ink:"#9A6A00", anim:"crunch",  fx:["🌽","🌾","✨"] }
  ];

const AUDIO_BASE = "/pkg-l8/audio/l8/";
const AUDIO_DIR = wx.env.USER_DATA_PATH + "/audio-l8-v1";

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
