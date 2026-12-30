# Word Video · 单词动画

把英语单词做成可以点击、会动、能朗读的网页故事。

**在线体验：** https://duandalei.github.io/Word-video/

## 这是什么

点图片或英文听美式发音，配合动画、音标和中文理解词义。首页可切换班级、按主题筛选，也可继续上次学习。

- 两个班级，20 个主题故事，共 299 个词条（含短语和跨课重复词）
- 每个词都有动画、IPA 音标和中文释义
- 支持全部连读、键盘切换
- 适配手机和桌面，支持深色模式与减少动态效果
- 纯 HTML / CSS / JavaScript，无需安装依赖

## 英语启蒙2班

[Finger Family · 手指家庭（第一课时）](class2-finger-family.html) 共 14 个词条。首页切换班级后可分别继续上次学习。

## 英语启蒙1班

| 故事 | 中文 | 单词数 | 在线打开 |
| --- | --- | ---: | --- |
| The Will Family's day out 1 | 威尔一家的出游 1 | 14 | [打开](https://duandalei.github.io/Word-video/will-family-day-out-1.html) |
| The Will Family's day out 2 | 威尔一家的出游 2 | 16 | [打开](https://duandalei.github.io/Word-video/will-family-day-out-2.html) |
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

1. 打开书架，首次可直接从动物园开始，也可以选择故事。点图片、英文、音标或中文均可重读。
2. 左右箭头换词，点击「听发音」可播放，播放中点击「停止」会停止声音和连读。选「全部连读」从第一词读到末尾，每词之间留出跟读时间。
3. 键盘左右键切换，页面空白处按空格重读，Esc 停止。聚焦按钮后，空格或回车执行按钮操作。
4. 仅在播放结束后计为已听。学习位置、已听记录保存在本机浏览器 localStorage，上次班级保存在本机，新标签页会恢复所选班级。分类保存在 sessionStorage。不会上传，不同浏览器之间不互通。清除站点数据会移除记录和缓存。
5. 支持 Service Worker 的浏览器在首次安装完成后显示下载按钮。1班书架可选「存全部」下载全站，2班书架可选「存2班」只下载2班和必要资源。按钮显示未压缩的估算大小，实际用量取决于压缩和本机已有缓存。保持页面打开直至显示保存完成。未下载时，已缓存的页面与音频仍可离线用。浏览器可能回收缓存，出门前可点下载重新检查。

## 本地预览

在项目目录运行 `python -m http.server 8000 --bind 127.0.0.1`，访问 <http://127.0.0.1:8000/>。直接打开 index.html 时使用原生媒体播放，没有 Service Worker，文件访问和存储行为取决于设备。手机测试使用 HTTPS 站点。

## 结构与发布

原生 HTML、CSS 和 JavaScript，无构建步骤、后端、外部接口、前端密钥或生产 npm 依赖。GitHub Pages 项目子目录和原课程链接保持不变。

| 文件 | 职责 |
| --- | --- |
| index.html、shelf.js | 书架、筛选、学习进度、离线下载入口 |
| 20 个课程 HTML | 本课 LESSONS、专属动画及 L5 人体部位 SVG |
| lesson.js、app.css、motions.css | 共用词卡、控制、布局、主题和跨课动画 |
| family.js | 手指家庭的分层插画和点读动作，在课内生成全部场景 |
| pictures.js、elephant.js | 课程场景、分层角色与动作。大象脚本仅在动物园使用 |
| art/、elephant-forest.webp | 首页横幅、课程封面、场景与物件插画。课程按当前词条加载 |
| elephant-demo.html | 独立样板，保留作效果对照，不计入课程和离线清单 |
| audio.js、audio/ | 共用播放器与 292 个 MP3，合计 3,328,128 字节 |
| icons/owl.svg、icons/owl-32.png | 书架猫头鹰标志、简化的标签页图标 |
| manifest.json、icons/、sw-register.js、sw.js、offline-list.js | 桌面入口、缓存与可选整站下载 |

保留原有 Pages 发布方式。发布前先更新版本，验证完毕后再合并到 main。站点首次访问仍须能连通源站，站内缓存不能修复 DNS、线路或源站访问故障。

- 新课复用现有 HTML 骨架，更新书架、课程计数、README、manifest 描述和测试预期。录音路径由英文小写化后将非字母数字序列换成短横线得到。课程页面、音频或插画有修改时，运行 `node tests/check.cjs --write` 更新离线清单和内容标识。2班新增课时也需同步更新 sw.js 的 secondClass 文件列表。
- 任意页面、脚本、样式或清单变化都要递增 sw.js 的 CACHE 版本。替换同路径录音还要递增 MEDIA。新版本安装后关闭旧页面再打开，重新检查离线包。更新时对照文件内容标识复用未变的课程、音频包和插画。旧版整站缓存中的 MP3 会尝试迁移。若中途失败请联网重试。
- 保持相对路径、同源资源和本地字体。应用启动缓存基础文件，课程与录音按需缓存。整站下载同时最多处理 3 个文件。课程插画异步加载，不阻塞点读。已启用 Service Worker 时，页面、脚本、样式和离线下载遇到临时错误最多重试一次，服务器返回 Retry-After 时不立即重试。

## 音频选择

| 方案 | 音色和稳定性 | 成本与访问 |
| --- | --- | --- |
| 现有美式 Jenny MP3 | 据原项目文档，预生成、同词同文件，可缓存 | 沿用静态托管，无额外接口或按次费用 |
| 浏览器系统语音 | 随系统、语言包和内置浏览器变化 | 无自建语音服务，离线能力因设备而异 |
| 在线 TTS | 可选音色，依赖接口和鉴权 | 需另行评估服务、费用、隐私与国内线路 |

保留第一种。未增加英式录音或切换开关。Web Audio 在点击时立即尝试恢复，最多保留六份解码数据。根据各录音波形跳过最多 120 ms 的前导静音，在检测到低幅信号前保留 70 ms，峰值增益最多 1.4 倍。静音键、输出设备和媒体权限仍可能影响播放。

《Finger Family》将 14 段录音全部内嵌，支持限制本地 MP3 访问的预览器。前两段到达后即可启动播放器，其余十二段随网页继续加载。若后半段未到达，直接点读后面的词可按需读取单个 MP3。其他课前两个词的 MP3 随 HTML 到达，减少首次点读的等待。其余 MP3 按课程顺序拼接为一个 71–257 KB 的二进制文件，支持分段读取。省流量或 2G 时推迟请求，音频包不可用时回退到单个 MP3。修改录音、词条或顺序后运行 `node tests/check.cjs --write` 同步更新页面内的录音、audio/*.bin 和离线清单。离线下载保存课程、插画与音频包，不再重复下载 292 个原文件。

iPhone、iPad、安卓、鸿蒙和微信内置浏览器默认复用原生 Audio 元素。优先播放已有的录音数据，不支持 Blob 时尝试同源 MP3。支持音频会话设置的浏览器会在点读时请求 playback 模式。桌面浏览器默认使用 Web Audio。直接打开本地文件时使用原生播放器。

在两种播放器均可用时，播放受阻会尝试另一种方式。若显示已播放却听不见，可点「没声音？切换」重读当前词，手动选择仅保存在当前标签页会话中。请同时检查媒体音量、蓝牙输出和应用静音设置。网页无法确认扬声器是否真正出声。隐藏页面、离开、切换和停止都会撤销旧播放任务。

## 验证

```sh
node tests/check.cjs
node tests/browser.cjs chromium
node tests/browser.cjs webkit
node tests/network.cjs
node tests/slow-start.cjs
node tests/offline.cjs
node tests/mobile-audio.cjs
```

第一项只需 Node。浏览器测试使用可由 Node 加载的 Playwright、本机 Chrome 及相应版本的 Playwright WebKit。测试自行在 127.0.0.1 启动临时子目录站点，无需修改生产依赖。浏览器测试检查页面异常、进度、连读、下载、离线点读、录音解码（引擎支持时）和多尺寸布局。网络测试主动注入失败，预期会看到失败请求。

### 发布前真机验收

- 在大陆移动网络和 Wi-Fi 上分别用 iPhone Safari、Android Chrome、鸿蒙浏览器、微信打开首次访问链接，记录首屏可点时间、首次出声耗时及失败请求。检查刘海、底部手势区、横竖屏和系统字体放大。
- slow-start.cjs 暂停后半段课程页面与插画的传输，验证前两个词能先点读，后到的插画对应当前单词。offline.cjs 验证离线重开、旧版缓存迁移、服务端错误和下载中断恢复。
- mobile-audio.cjs 使用 Chromium 模拟设备标识和播放失败。真机应另测响铃与静音模式、扬声器与耳机、手动切换、连续播放及从后台返回后的点读。
- 测试静音开关、蓝牙、来电中断、锁屏、返回、微信再次打开链接。快速连续换词，确认没有旧词迟到、重叠或后台连读。
- 听辨轻辅音、短词和长短语，复核音标与音量。浏览器解码与波形检查不能代替逐词听审。
- 下载完成后开飞行模式，重新启动桌面入口，抽查未访问的课及其录音。模拟存储不足和清理缓存后重新联网。
