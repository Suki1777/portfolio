# 徐诗淇 · Portfolio（宽幅画室版 v5）

一个「点开油漆桶、翻开一卷画幅」的作品集：宽幅画室场景里，绿发小画家绕着四个奶油色颜料桶来回走，紫色贝雷帽的小黑猫绕着她转圈；四个桶分别通向核心项目 / 精选作品 / 幕后与现场 / 关于我。

## 人物与动效（v5 新增）

- 女孩、黑猫、四个颜料桶都是**手写内联 SVG**，没有用位图：颜色靠 CSS 变量 `--paint / --paint2`（每个桶一组），要换色改 `.bucket[data-part="..."]` 那四行即可。
- 角色走位在 `v4.css` 的 `@keyframes patrol`（女孩，30 秒一轮）；猫的绕行是 `catLoop`（15 秒一轮，含转身 `scaleX(-1)` 与轻微起伏）；身体呼吸感是 `stroll / catBob`。
- 想让她走得更远/更近：改 `patrol` 里的 `translateX(-33cqw)` 与 `translateX(24cqw)`；想让猫绕得更大：改 `catLoop` 里的 `±8cqw`。
- 系统开了「减少动态效果」时，所有动画会自动停住（`@media (prefers-reduced-motion: reduce)`）。
- 首页已去掉颜文字；需要的话 `index.html` 里 `.kao` 的样式还在，加回一行 `<span class="kao kao--2">…</span>` 就能用。

---

## 一、怎么打开

**直接双击 `index.html` 即可**（所有路径都是相对路径，`file://` 也能跑）。

想在本地起服务（推荐，字体和图片加载更稳）：

```bash
cd portfolio-site
python -m http.server 8777
# 然后浏览器打开 http://127.0.0.1:8777/index.html
```

## 二、文件结构

```
portfolio-site/
├─ index.html                 画室首页（四个油漆桶 + 四张画幅）
├─ project.html               项目详情页（?p=shadeng / paiwan / recruit）
├─ resume.html                可打印的 A4 简历页
├─ assets/
│  ├─ css/v4.css              全部样式（首页 + 详情页共用，约 33KB；末尾 v5 段是角色与桶）
│  ├─ css/style.css           只给 resume.html 用的打印版式
│  ├─ js/v4.js                画幅开合、作品渲染、筛选、灯箱、简历注入
│  ├─ js/data.js              精选作品 19 条 + 幕后 9 张的数据
│  ├─ js/projects.js          三个项目的全部正文
│  ├─ js/resume-frag.js       简历内容（唯一来源）
│  └─ img/
│     ├─ works/               海报、门票、邀请函、主视觉、现场照（均为 .webp）
│     ├─ behind/              幕后与现场（9 张原图）
│     ├─ recruit/             寒招实践现场（6 张）
│     └─ shadeng/             剔墨纱灯产品与纹样（18 张）
└─ README.md
```

## 三、交互

| 操作 | 效果 |
| --- | --- |
| 点油漆桶 / 点桶下的名字 | 打开对应的画幅（地址栏变成 `#projects` 等，可以直接分享链接） |
| 键盘 `1` `2` `3` `4` | 依次打开四张画幅 |
| `Esc` 或右上角 ✕ | 关闭画幅 |
| 画幅里点作品图 | 灯箱放大，`←` `→` 翻页 |
| 精选作品里的「网格 / 弧线」 | 切换排布，弧线模式卡片沿曲线散开 |
| 「全部 / 海报 / 活动物料 / 摄影 / 公众号推文」 | 按类型筛选 |
| 项目卡「查看案例」 | 进入 `project.html` 完整案例（左侧目录随滚动高亮） |

## 四、要改内容，改哪里

| 想改 | 文件 | 位置 |
| --- | --- | --- |
| 精选作品（图片、标题、类型、外链） | `assets/js/data.js` | `window.WORKS` |
| 幕后与现场照片 | `assets/js/data.js` | `window.BEHIND` |
| 项目正文、成果数字 | `assets/js/projects.js` | 每个项目的 `sections[].html` |
| 简历（关于我画幅 + 简历页同步） | `assets/js/resume-frag.js` | 整个 HTML 字符串 |
| 首页大字、桶名 | `index.html` | `.wordmark` / `.bucket__cap` |
| 人物 / 猫 / 桶的画法 | `index.html` 内联 SVG + `assets/css/v4.css` 末尾 v5 段 | 搜 `class="girl"` / `class="cat"` / `class="bucket__art"` |
| 配色 | `assets/css/v4.css` | `:root` 里的 `--coral / --blue / --amber / --moss` |

## 五、还需要替换的占位

- 关于我画幅里的 **XSQ 字母卡**：换成你的照片（把 `.about-me__card` 里的字母换成 `<img>`）。
- 6 条「公众号推文」现在只有编号和类型说明：换成真实标题 + 封面图，或删掉。
- 首页右上角「邮箱」按钮已接 `13538597719@163.com`，可直接用。

## 六、上线

把整个 `portfolio-site` 文件夹拖到任意静态托管即可（GitHub Pages、Vercel、Netlify、腾讯云 COS…），不需要构建、没有依赖。

## 七、已知说明

- 字体走 Google Fonts（Fredoka / Nunito / Noto Sans SC）。**国内网络或离线会回退到系统字体**，版式不会坏，只是圆润感弱一点。想完全本地化：把 woff2 放进 `assets/fonts/` 并改成 `@font-face`。
- 人物与小黑猫都是手写 SVG（`index.html` 内联），没有引用任何第三方图片，可自由改颜色、改动作。
- 幕后与现场的原图分辨率较低（360–470px），放大到全宽会有点糊，这是素材本身的限制。
- 图片全部为 WebP（质量 72，最长边 ≤1400px），原始 jpg/png 已移出工程备份；新增图片请先导出 WebP 再引用。

---

## 八、v5.1 体检修复（2026-12-06）

| 改动 | 位置 | 为什么 |
| --- | --- | --- |
| 次要文字色 `--muted` 从 `#8C8474` 加深到 `#6E6758` | `assets/css/v4.css:12` | 原色在奶油底上只有 3.47:1，未达 WCAG AA 4.5:1；现在约 5.2:1 |
| 移动端顶栏改固定字号（15px / 12px）、按钮补 44×38 点击区 | `v4.css` 的 `@media (max-width:900px)` | 原用 `1.35cqw`，390px 屏上只剩 5.3px，基本看不清、点不到 |
| 移动端字标上移，避免贴住变高的顶栏 | 同上 `.wordmark{margin-top:88px}` | 顶栏从 30px 长到 56px 后只有 2px 间隙 |
| 画幅顶栏在窄屏隐藏英文副标、标题不换行 | 同上 `.canvas__bar` 段 | 「精选作品 + 02 / 04」原来被挤成两行 |
| 筛选按钮里的数量补对比度、字号 12px | `.filters button i` / `.on i` | 原来 2.99:1，选中态还会黑底黑字 |
| 各类 10.5–11.5px 小字提到 12px | `.abox h3`、`.idcard .meta`、`.capmap a em` 等 | 低于 12px 在中文里发虚 |
| 能力标签不再被挤断行 | `.abox li b{white-space:nowrap}`、`.nw` | 「数据分析」原来折成两行 |
| 画幅打开时隐藏首页顶栏 | `body:has(.canvas.on) .bar` | 避免顶栏透过遮罩 |
| 34 张图片转 WebP | `assets/img/**/*.webp` | 7.0MB → 2.4MB，首屏插画 443KB → 53KB |
| 新增分享卡片 | `index.html` head + `assets/img/og-cover.jpg` | 之前没有 og 标签，微信/招聘系统里分享是白板 |

**上线前记得**：把 `og:image` / `twitter:image` 换成完整 https 地址（现在写的是相对路径，部分平台不认）。
（v5.2 已改为 `https://portfolio-xushiqi.netlify.app/...`，见下节。）

## 九、v5.2 字体本地化 + 推文封面（2026-12-06）

**上线地址**：https://portfolio-xushiqi.netlify.app （GitHub `Suki1777/portfolio` → Netlify 自动部署）

| 改动 | 位置 | 为什么 |
| --- | --- | --- |
| 字体全本地化，不再请求 Google Fonts | 新增 `assets/css/fonts.css` + `assets/fonts/*.woff2`（12 个，225KB） | 国内访问 Google Fonts 会卡 1–2 秒白屏，字标还可能塌成系统字体 |
| 拉丁字用 Fredoka / Nunito / Inter Tight / Instrument Serif 静态子集 | 同上 | 只保留 latin 子集，每款 15–22KB；可变字体换成了按字重拆分的静态文件，避免伪粗体 |
| 中文交给系统字体 | `v4.css:22-23`、`style.css:20-21` 的字体栈 | 全量思源黑体单字重 1.6MB，不划算；苹方 / 微软雅黑观感接近 |
| 首页预加载字标与正文字体 | `index.html` 的两个 `<link rel="preload">` | 减少首屏字标闪动 |
| 6 条公众号推文补封面与真实标题 | `assets/js/data.js` 的 `cover` / `real` 字段、`v4.js` 渲染、`v4.css` 的 `.work--article` | 原来只有编号和技能标签，不知道是哪篇推文 |
| 封面图统一 2.35:1 裁切 | `assets/img/works/article-1..6.webp` | 与公众号封面比例一致，不拉伸 |
| 缓存策略改为 1 小时回源校验 | `netlify.toml` | 图片/CSS/JS 文件名不带哈希，强缓存一年会导致换图后看不到新版 |

**换图规则**：直接覆盖同名文件即可，1 小时内全量生效，不需要改文件名。

**改内容流程**：改本机文件 → 上传到 GitHub（网页 Upload files 或 `git push`）→ Netlify 一分钟内自动重新部署，域名不变。

## 十、v5.3 四个颜料桶换成新插画（2026-12-06）

| 改动 | 位置 | 说明 |
| --- | --- | --- |
| 四个桶由内联 SVG 换成位图 | `index.html` 的 `<img class="bucket__art">` | 一张 2×2 的插画切成四张，`index.html` 从 28KB 降到 16KB |
| 新图 | `assets/img/buckets/bucket-{projects,works,behind,about}.webp` | 绿 / 紫 / 黄 / 粉，各约 70KB，620px 高；底色已抠成透明 |
| 行的位置与大小 | `v4.css` 的 `.buckets{left:15.4cqw;bottom:10.2cqw}`、`.bucket{width:19.2cqw}` | 新插画比旧 SVG 扁，宽度放大约 3%、整行抬高，避免顶部空一大块 |
| 图片规则 | `v4.css` 的 `.bucket__art{aspect-ratio:733/620;object-fit:contain}` | 保持原始比例，不被拉变形 |

**要再换桶**：直接覆盖同名 webp 即可，保持 733:620 左右的比例、透明底，其余不用改。颜色对应的按钮是 `data-part="projects/works/behind/about"`。

## 十一、v5.4 简历换成正式版 + 动效手感（2026-12-06）

### 简历
- 内容以 `徐诗淇 13538597719 中央民族大学 数字经济 27.1月初到岗 一周五天 大于六个月.pdf` 为准，逐句对齐；正文在 `assets/js/resume-frag.js`（唯一来源，`resume.html` 与首页「关于我」画幅共用）。
- 新增证件照 `assets/img/portrait/xushiqi.jpg`（480×640，38KB，从原 PDF 首页裁出）。
- 新增 `assets/pdf/xushiqi-resume.pdf`（原版 299KB），`resume.html` 右上角多了「下载 PDF」按钮。
- 到岗信息做成胶囊标签（2027.1 月初可到岗 · 每周 5 天 · 可实习 6 个月以上）；删掉了原来自拟的「求职意向」「自我评价」两节，与 PDF 保持一致。
- 打印：`style.css` 的 `@media print` 里单独一套字号（正文 11.2px / 行高 1.62），@page 边距 12mm，A4 一页放得下；用 794×1123 视口量过，内容约占页高 87%。
- 「关于我」画幅里的简历预览用 `columns:2` 排版，证件照在那里面隐藏（`display:none`），避免多栏把图挤到第二栏。

### 动效（都不影响 `prefers-reduced-motion`，一处开关全停）
| 位置 | 做法 |
| --- | --- |
| 小画家走位 | `.walkway` 用 `translate` 属性走一条 44s 的路线：左端起步 → 中段停 2s → 走到右端 → **转身**（`.girl__flip` 的 `scaleX` 翻转）→ 一个 1s 的小跳 → 后排停一下 → 走回左端 |
| 呼吸与摆幅 | `.girl` 的 `stroll` 保留，改为 3.4s 的轻微起伏 + 1° 左右摇摆 |
| 小黑猫 | `catLoop` 改成 22s 的八字绕行：绕到身前 → 侧身翻向 → 停 1s → 再绕回；`catBob` 保持 1.15s 的起伏 |
| 四个桶 | `.bucket__art` 加 7s 的 `bucketIdle`（上下 0.55cqw），四个桶延迟错开 -1.8s / -3.4s / -5.1s，不会齐刷刷一起动 |
| 指针视差 | `v4.js` 里 `parallax()`：指针在舞台上移动时，桶这一排最多平移 9px / 5px，缓动跟随；触摸设备和减少动效时自动关掉 |
| 画幅内容 | 画幅打开后 `.pcard / .work / .behind figure / .abox` 依次浮上来（`cardIn`，每张相差 45ms，最多 420ms）；只动 `opacity` 和 `translate`，不抢 hover 的 `transform` |

### 想改回「直线走」
把 `.walkway` 的 `animation` 换成单轴 `translateX` 关键帧即可；`girlTurn`、`bucketIdle`、`parallax()` 都可以单独删掉。

## 十二、项目详情页的入场动效（2026-12-06）

- `project.html` 末尾内联脚本新增 `reveal()`：用 `IntersectionObserver` 给首屏（badge / h1 / 副标题 / 简介 / 右侧信息卡）、封面、每个章节、图组与步骤块、页尾「下一个项目」加 `.reveal` 类，进入视口时加 `.in`。
- 首屏按 70ms 递进（最多 350ms），章节内的 `.step` 与 `.gal__i` 按 45ms 递进（最多 360ms）；进入一次后立刻 `unobserve`，不会反复触发。
- 样式在 `v4.css`：`.reveal{opacity:0;translate:0 16px}`、`.reveal.in{opacity:1;translate:0 0;transition:opacity .65s,translate .65s}`；只动 `opacity` 与 `translate`，不碰 `transform`，所以不影响卡片 hover 和灯箱。
- 系统开了「减少动态效果」或浏览器不支持 `IntersectionObserver` 时，全部直接可见。
- 顺带修了这一页原有的可读性问题：目录序号 `#969082 → #6E6A5C`（2.77:1 → 5.2:1）、`.badge` 11→12px 并加深、`.p-meta dt` 10→12px、信息卡按钮 11.5→12px、无封面项目的图形占位小字 11→12px。
