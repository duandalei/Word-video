# Word Video · 单词动画

把英语单词做成可以点击、会动、能朗读的网页故事。

**在线体验：** https://duandalei.github.io/Word-video/

## 这是什么

每个单词都是一张互动卡片：点击词卡、点击画面，或按 ▶，页面会用浏览器英文语音朗读单词，同时播放与词义对应的动画。适合孩子、英语初学者或课堂演示使用。

- 19 个主题故事，共 285 个单词
- 每个词都有动画、IPA 音标和中文释义
- 支持全部连读、键盘切换
- 适配手机和桌面，支持深色模式与减少动态效果
- 纯 HTML / CSS / JavaScript，无需安装依赖

## 故事书架

| 故事 | 中文 | 单词数 | 在线打开 |
| --- | --- | ---: | --- |
| The Will Family's day out 1 | 威尔一家的出游（上） | 14 | [打开](https://duandalei.github.io/Word-video/will-family-day-out-1.html) |
| The Will Family's day out 2 | 威尔一家的出游（下） | 16 | [打开](https://duandalei.github.io/Word-video/will-family-day-out-2.html) |
| The Will Family's day out 3 | 威尔一家的出游 3 | 14 | [打开](https://duandalei.github.io/Word-video/will-family-day-out-3.html) |
| The Will Family's day out 4 | 威尔一家的出游 4 | 17 | [打开](https://duandalei.github.io/Word-video/will-family-day-out-4.html) |
| The Will Family's day out 5 | 威尔一家的出游 5 | 10 | [打开](https://duandalei.github.io/Word-video/will-family-day-out-5.html) |
| G1 Take a guess | 猜一猜 | 15 | [打开](https://duandalei.github.io/Word-video/g1-take-a-guess.html) |
| G2 Magic wand | 魔法棒 | 10 | [打开](https://duandalei.github.io/Word-video/g2-magic-wand.html) |
| G3 Tickle monster | 挠痒痒怪兽 | 13 | [打开](https://duandalei.github.io/Word-video/g3-tickle-monster.html) |
| G4 Peek-a-boo | 捉迷藏 | 13 | [打开](https://duandalei.github.io/Word-video/g4-peek-a-boo.html) |
| L10 My best friend | 我的小狗朋友 | 12 | [打开](https://duandalei.github.io/Word-video/l10-my-best-friend.html) |
| L9 You make me smile | 你让我微笑 | 22 | [打开](https://duandalei.github.io/Word-video/l9-you-make-me-smile.html) |
| L8 I'm a little farmer | 小农夫的一天 | 22 | [打开](https://duandalei.github.io/Word-video/l8-im-a-little-farmer.html) |
| L7 Five little ducks | 五只小鸭子 | 20 | [打开](https://duandalei.github.io/Word-video/l7-five-little-ducks.html) |
| L6 Row your boat | 丛林小河 | 17 | [打开](https://duandalei.github.io/Word-video/l6-row-your-boat.html) |
| L5 Go away mosquito | 蚊子包 | 16 | [打开](https://duandalei.github.io/Word-video/l5-go-away-mosquito.html) |
| L3 rain rain go away | 晴天雨天 | 17 | [打开](https://duandalei.github.io/Word-video/l3-rain-rain-go-away.html) |
| L2 I have a pet cat | 小猫的一天 | 13 | [打开](https://duandalei.github.io/Word-video/l2-i-have-a-pet-cat.html) |
| L1 Let’s go to the supermarket | 从种子到大树 | 13 | [打开](https://duandalei.github.io/Word-video/L1%20Let%E2%80%99s%20go%20to%20the%20supermarket.html) |
| A Day at the Zoo | 动物园的一天 | 11 | [打开](https://duandalei.github.io/Word-video/zoo.html) |

## 怎么用

1. 打开 [在线首页](https://duandalei.github.io/Word-video/) 或本地 `index.html`。
2. 从“故事书架”选择一个故事。
3. 点击任意词卡切换单词，点击画面或 ▶ 听发音。
4. 使用 `←` / `→` 切换单词，空格键重新朗读。
5. 需要连续听时打开“🔁 全部连读”。

朗读使用预先生成的 mp3 音频（`audio/` 目录），不依赖浏览器的语音合成能力，微信、百度等内置浏览器也能正常播放。

## 项目结构

```text
.
├── index.html            # 故事书架首页
├── manifest.json         # PWA 应用清单（名称、图标、独立窗口）
├── sw.js                 # Service Worker：全站离线缓存
├── sw-register.js        # 注册 Service Worker
├── icons/                # PWA 图标（192 / 512 / maskable / apple-touch）
├── audio/                # 278 个 mp3 朗读音频（覆盖 285 个单词）
├── fonts/                # 本地字体 Baloo 2 与 Nunito（woff2）
├── will-family-day-out-1.html    # The Will Family's day out 1
├── will-family-day-out-2.html    # The Will Family's day out 2
├── will-family-day-out-3.html    # The Will Family's day out 3
├── will-family-day-out-4.html    # The Will Family's day out 4
├── will-family-day-out-5.html    # The Will Family's day out 5
├── g1-take-a-guess.html          # G1 Take a guess
├── g2-magic-wand.html            # G2 Magic wand
├── g3-tickle-monster.html             # G3 Tickle monster
├── g4-peek-a-boo.html             # G4 Peek-a-boo
├── l9-you-make-me-smile.html     # L9 You make me smile
├── l10-my-best-friend.html       # L10 My best friend
├── l7-five-little-ducks.html     # L7 Five little ducks
├── l8-im-a-little-farmer.html    # L8 I'm a little farmer
├── l6-row-your-boat.html         # L6 Row your boat
├── l3-rain-rain-go-away.html     # L3 rain rain go away
├── l5-go-away-mosquito.html      # L5 Go away mosquito
├── l2-i-have-a-pet-cat.html      # L2 I have a pet cat
├── L1 Let’s go to the supermarket.html  # L1 Let’s go to the supermarket
├── zoo.html              # A Day at the Zoo
├── CLAUDE.md             # 项目协作说明
└── .gitignore
```

每个动画页面都是独立的单文件页面，包含自己的样式、单词数据和朗读逻辑。

## 本地预览

直接双击 `index.html` 即可。也可以在当前目录启动一个本地服务器：

```bash
python -m http.server 8000
```

然后打开 <http://localhost:8000>。

## 技术说明

- 原生 HTML、CSS、JavaScript，无框架、无构建步骤
- 每个单词的英文朗读是预生成的 mp3（微软 Jenny 语音），预解码后用 Web Audio 播放，不依赖浏览器的语音合成。Web Audio 遵循系统静音键：手机拨到静音档时不会发声
- GitHub Pages 托管在线版本
- 所有动画页面都包含 `<meta name="viewport" content="width=device-width, initial-scale=1">`。缺少这行时，手机浏览器会按约 980px 的桌面宽度渲染再整体缩小，页面看起来像横屏且字很小；电脑端不受影响
- 通过 `.gitignore` 排除本地截图、临时测试页和本地 Claude 设置

## 网络优化约定

国内访问 GitHub Pages 较慢，以下设计是为了减少等待，**修改时请保留**：

1. **音频预取解码成 AudioBuffer，用 Web Audio 播放**
   页面打开后用 `fetch` 取回本课全部 mp3，用 `decodeAudioData` 解码成 `AudioBuffer`；点击时新建 `AudioBufferSourceNode` 并 `start()`。
   不要改回 `HTMLAudioElement`：iOS 上实测 `play()` 会同步阻塞主线程约 700ms（即使音频已经预取完），每次点词都会明显卡顿。也不要改回 `preload = "auto"`：iOS Safari 会忽略媒体元素的 preload（低电量模式尤甚）。
2. **切换单词后同步朗读，不加延时**
   切换后直接调用 `readWord()`，声音在点击手势内开始，iOS 播放更稳，用户点完即响。
   不要加 `setTimeout`：之前有 380ms 的延时，切换会明显变慢。
3. **字体本地托管**
   Baloo 2 与 Nunito 托管在 `fonts/`，不依赖 Google Fonts（国内经常连不上）；加载失败时回退到系统字体（`system-ui` / `PingFang SC` / `Microsoft YaHei`）。
4. **Service Worker 离线缓存**
   `sw.js` 首次访问时预缓存全部页面、字体、图标和 278 个音频，之后页面用 stale-while-revalidate、静态资源用 cache-first，断网也能打开。
   发布新内容后，把新增文件加进 `sw.js` 的预缓存列表，并把 `VERSION` 加 1；旧缓存会在新版本激活时自动删除。
   `file://` 下 Service Worker 不生效，测试离线请用本地服务器（见上一节）。

新增课程页面时，复制现有页面的 speech 代码段和字体声明，不要重写。

## 发布

推送到 `main` 分支后，GitHub Pages 会自动重新发布，通常需要等待 30–60 秒：

```bash
git add .
git commit -m "更新说明"
git push
```
