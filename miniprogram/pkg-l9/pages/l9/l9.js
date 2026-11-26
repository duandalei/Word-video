const LESSONS = [
    { word:"smile",                            ipa:"/smaɪl/",                       cn:"微笑",                   art:"😊",   scale:1,   color:"#D9694F", ink:"#9B3A24", anim:"smile",    fx:["💗","✨","😊"], small:"💗", smallLabel:"heart" },
    { word:"proud",                            ipa:"/praʊd/",                       cn:"自豪",                   art:"🏅",   scale:1,   color:"#D9A227", ink:"#8C6400", anim:"proud",    fx:["🏅","✨","🌟"], small:"🎖️", smallLabel:"medal" },
    { word:"always",                           ipa:"/ˈɔːlweɪz/",                    cn:"总是",                   art:"♾️",   scale:1,   color:"#C6567A", ink:"#8C2F4F", anim:"always",   fx:["💗","♾️","✨"] },
    { word:"best",                             ipa:"/best/",                        cn:"最好的",                 art:"🏆",   scale:1,   color:"#D9922B", ink:"#94600D", anim:"best",     fx:["🏆","🌟","✨"] },
    { word:"so much",                          ipa:"/soʊ mʌtʃ/",                    cn:"很多很多",               art:"💞",   scale:1,   color:"#C75B84", ink:"#8F3054", anim:"hug",      fx:["💞","💕","✨"], small:"💕", smallLabel:"hugs" },
    { word:"so lucky",                         ipa:"/soʊ ˈlʌki/",                   cn:"真幸运",                 art:"🍀",   scale:1,   color:"#56A06A", ink:"#2F6C42", anim:"lucky",    fx:["🍀","✨","🌟"] },
    { word:"have",                             ipa:"/hæv/",                         cn:"拥有",                   art:"🫶",   scale:1,   color:"#D9747F", ink:"#9C3E4A", anim:"hold",     fx:["🫶","💗","✨"], small:"🎁", smallLabel:"gift" },
    { word:"mean",                             ipa:"/miːn/",                        cn:"意味着",                 art:"💬",   scale:1,   color:"#5F8FC4", ink:"#37639C", anim:"mean",     fx:["💬","💗","✨"] },
    { word:"world",                            ipa:"/wɜːrld/",                      cn:"世界",                   art:"🌍",   scale:1,   color:"#4E9BC4", ink:"#26678C", anim:"world",    fx:["🌍","✨","🌟"] },
    { word:"grow",                             ipa:"/ɡroʊ/",                        cn:"长大",                   art:"🌱",   scale:1,   color:"#6DA85E", ink:"#416F33", anim:"grow",     fx:["🌱","🌿","✨"] },
    { word:"bravery",                          ipa:"/ˈbreɪvəri/",                   cn:"勇敢",                   art:"🦁",   scale:1,   color:"#D98A2E", ink:"#96590E", anim:"brave",    fx:["🦁","✨","🔥"], small:"🛡️", smallLabel:"shield" },
    { word:"kindness",                         ipa:"/ˈkaɪndnəs/",                   cn:"善良",                   art:"💗",   scale:1,   color:"#D96E9A", ink:"#9C385F", anim:"kind",     fx:["💗","🌸","✨"] },
    { word:"joy",                              ipa:"/dʒɔɪ/",                        cn:"快乐",                   art:"🎉",   scale:1,   color:"#E0803C", ink:"#A5520F", anim:"joy",      fx:["🎉","✨","🌟"], small:"🎈", smallLabel:"balloon" },
    { word:"brush your teeth all by yourself", ipa:"/brʌʃ jɔːr tiːθ ɔːl baɪ jɔːrˈself/", cn:"自己刷牙",           art:"🪥",   scale:1,   color:"#4FA3A8", ink:"#276B70", anim:"brush",    fx:["🪥","✨","💧"] },
    { word:"share your strawberry",            ipa:"/ʃer jɔːr ˈstrɔːberi/",        cn:"分享你的草莓",           art:"🍓",   scale:1,   color:"#D64F63", ink:"#942A3A", anim:"share",    fx:["🍓","💗","✨"] },
    { word:"get up by yourself after falling", ipa:"/ɡet ʌp baɪ jɔːrˈself ˈæftər ˈfɔːlɪŋ/", cn:"跌倒后自己站起来", art:"🩹",   scale:1,   color:"#C77B4E", ink:"#8A4A24", anim:"standup",  fx:["🩹","✨","💪"] },
    { word:"strong and brave",                 ipa:"/strɔːŋ ænd breɪv/",            cn:"坚强又勇敢",             art:"💪",   scale:1,   color:"#C1683D", ink:"#8A3F1D", anim:"flex",     fx:["💪","✨","🔥"], small:"🦁", smallLabel:"lion" },
    { word:"unique",                           ipa:"/juˈniːk/",                     cn:"独一无二的",             art:"🌟",   scale:1,   color:"#B986C9", ink:"#7E4E92", anim:"unique",   fx:["🌟","✨","💫"] },
    { word:"how creative",                     ipa:"/haʊ kriˈeɪtɪv/",               cn:"多么有创意",             art:"🎨",   scale:1,   color:"#8E73C4", ink:"#5C4389", anim:"creative", fx:["🎨","✨","🌟"] },
    { word:"put on your shoes",                ipa:"/pʊt ɑːn jɔːr ʃuːz/",           cn:"穿上鞋子",               art:"👟",   scale:1,   color:"#4E8FC4", ink:"#2A5E8E", anim:"step",     fx:["👟","✨","💫"] },
    { word:"flip the leaves",                  ipa:"/flɪp ðə liːvz/",               cn:"翻书页",                 art:"📖",   scale:1,   color:"#C98B3C", ink:"#8B5612", anim:"flip",     fx:["📖","🍃","✨"] },
    { word:"shining moments",                  ipa:"/ˈʃaɪnɪŋ ˈmoʊmənts/",           cn:"闪光的时刻",             art:"✨",   scale:1,   color:"#D9B52B", ink:"#8A6E00", anim:"shine",    fx:["✨","🌟","💫"], small:"⭐", smallLabel:"star" }
  ];

const AUDIO_BASE = "/pkg-l9/audio/l9/";
const AUDIO_DIR = wx.env.USER_DATA_PATH + "/audio-l9-v1";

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
