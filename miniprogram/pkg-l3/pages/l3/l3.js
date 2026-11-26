const LESSONS = [
    { word:"rain",                ipa:"/reɪn/",                    cn:"雨",           art:"☔",  scale:.95, color:"#4FA8D8", ink:"#256E9C", anim:"drop",    fx:["💧","🌧️","✨"] },
    { word:"rainy",               ipa:"/ˈreɪni/",                  cn:"下雨的",       art:"🌧️", scale:1,   color:"#3B82C4", ink:"#1D5A8F", anim:"drizzle", fx:["💧","☔","✨"] },
    { word:"thunder",             ipa:"/ˈθʌndər/",                 cn:"雷；打雷",     art:"🌩️", scale:1,   color:"#7C6BD6", ink:"#5445A8", anim:"shake",   fx:["⚡","💥","✨"] },
    { word:"open the curtain",    ipa:"/ˈoʊpən ðə ˈkɜːrtn/",       cn:"拉开窗帘",     art:"🪟",  scale:.95, color:"#C98A3E", ink:"#8E5A1A", anim:"open",    fx:["✨","🪟","🌤️"] },
    { word:"look outside",        ipa:"/lʊk ˌaʊtˈsaɪd/",           cn:"向外看",       art:"👀",  scale:.95, color:"#2F9FB8", ink:"#16738A", anim:"peek",    fx:["🔍","✨","👀"] },
    { word:"come again another day", ipa:"/kʌm əˈɡen əˈnʌðər deɪ/", cn:"改天再来吧",   art:"🎶",  chip:"🌧️", scale:.95, color:"#6A8FD8", ink:"#4463A8", anim:"sway",    fx:["🎵","💧","✨"], small:"🌧️", smallLabel:"rain" },
    { word:"windy",               ipa:"/ˈwɪndi/",                  cn:"有风的",       art:"🌬️", scale:1,   color:"#5BAE9E", ink:"#2F7D6E", anim:"gust",    fx:["🍃","💨","✨"] },
    { word:"sunny",               ipa:"/ˈsʌni/",                   cn:"晴朗的",       art:"☀️",  scale:1,   color:"#F5B301", ink:"#9A6B00", anim:"shine",   fx:["☀️","✨","🌟"] },
    { word:"play basketball",     ipa:"/pleɪ ˈbæskɪtbɔːl/",        cn:"打篮球",       art:"🏀",  scale:.95, color:"#F2764B", ink:"#B4421C", anim:"bounce",  fx:["🏀","💨","✨"] },
    { word:"have a picnic",       ipa:"/hæv ə ˈpɪknɪk/",           cn:"去野餐",       art:"🧺",  scale:1,   color:"#E2568C", ink:"#B32862", anim:"pop",     fx:["🧺","🥪","✨"] },
    { word:"play with a water gun", ipa:"/pleɪ wɪð ə ˈwɔːtər ɡʌn/", cn:"玩水枪",      art:"🔫",  scale:.9,  color:"#2FA8E0", ink:"#16719E", anim:"squirt",  fx:["💦","💧","✨"] },
    { word:"blow bubbles",        ipa:"/bloʊ ˈbʌblz/",             cn:"吹泡泡",       art:"🫧",  scale:.95, color:"#8E7BD8", ink:"#5F4CA8", anim:"float",   fx:["🫧","✨","💫"] },
    { word:"play with sand",      ipa:"/pleɪ wɪð sænd/",           cn:"玩沙子",       art:"🏖️", scale:.95, color:"#D9A227", ink:"#8F6600", anim:"sway",    fx:["🏖️","🐚","✨"] },
    { word:"go fishing",          ipa:"/ɡoʊ ˈfɪʃɪŋ/",              cn:"去钓鱼",       art:"🎣",  scale:.95, color:"#2F6FB0", ink:"#1C4C82", anim:"sway",    fx:["🐟","💧","✨"] },
    { word:"go swimming",         ipa:"/ɡoʊ ˈswɪmɪŋ/",             cn:"去游泳",       art:"🏊",  scale:.95, color:"#18A0A8", ink:"#0C6E74", anim:"swim",    fx:["💦","🌊","✨"] },
    { word:"go sunbathing",       ipa:"/ɡoʊ ˈsʌnbeɪðɪŋ/",          cn:"去晒太阳",     art:"⛱️", scale:.95, color:"#F0862B", ink:"#B85408", anim:"breathe", fx:["☀️","🕶️","✨"] },
    { word:"go square dancing",   ipa:"/ɡoʊ skwer ˈdænsɪŋ/",       cn:"去跳广场舞",   art:"💃",  scale:.95, color:"#E5484D", ink:"#C0272D", anim:"waddle",  fx:["🎵","💃","✨"] }
  ];

const AUDIO_BASE = "/pkg-l3/audio/l3/";
const AUDIO_DIR = wx.env.USER_DATA_PATH + "/audio-l3-v1";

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
