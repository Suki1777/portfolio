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
