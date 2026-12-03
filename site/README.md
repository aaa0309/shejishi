# 陈中梁 — 平面设计师作品集

一个暗色、克制、偏编辑设计的个人作品集站点，使用 **React 19 + Vite 8**，无 UI 框架。内容来自简历 `个人简历2.pdf`，包含企业画册与产品手册两个案例。

## 运行

要求 Node.js ≥ 20.19（或 ≥ 22.12）。

```bash
cd site
npm install
npm run dev
```

打开终端输出的地址（默认 `http://127.0.0.1:5173`）。

生产构建与本地预览：

```bash
npm run build
npm run preview
```

## 页面结构

| 模块 | 文件 | 说明 |
| --- | --- | --- |
| 顶部导航 | `src/components/Header.jsx` | 首屏内随页面滚动，越过首屏后吸附顶部；磨砂玻璃（blur + brightness）、滑入动画、当前章节高亮 |
| 全屏首页 | `src/components/Hero.jsx` | 深色视频首屏：朱红 CHEN ZHONGLIANG 巨幅字标、括号元信息、中文主标题、联系按钮、湖北时间 |
| 滚动字带 | `src/components/Marquee.jsx` | 细分隔带，衔接首页与经历 |
| 个人经历 | `src/components/About.jsx` | 肖像、个人介绍、可复制联系方式、带边框光晕的工作与教育卡片、项目数据 |
| 边框光晕 | `src/components/BorderGlow.jsx` | React Bits BorderGlow：跟随鼠标方向的渐变描边与外发光；样式在 `BorderGlow.css` |
| 经历区背景 | `src/components/Grainient.jsx` | React Bits Grainient：WebGL 流动颗粒渐变，作为首屏下方（字带 + 个人经历）的环境背景 |
| 动效系统 | `src/useMotion.js` | GSAP + ScrollTrigger：开场幕布、首屏标题遮罩/压缩归位、英文大标题、卡片 stagger、图片 reveal 与视差 |
| 精选项目 | `src/components/Work.jsx` | 4 张大卡片，非对称 12 栏网格，点击打开案例弹窗 |
| 案例弹窗 | `src/components/ProjectModal.jsx` | 键盘 ← → 切换、Esc 关闭、锁定页面滚动 |
| 个人优势 | `src/components/Capabilities.jsx` | 3 × 2 能力卡片 |
| 联系方式 | `src/components/Contact.jsx` | 整屏收尾页、状态、邮箱、事实信息与本地时间 |

全局样式在 `src/styles.css`，内容数据集中在 `src/data.js`。

`BorderGlow` 来自 React Bits（`https://reactbits.dev/r/BorderGlow-JS-CSS.json`），已去掉 `'use client'`，并把默认的紫/粉/蓝渐变改成站点朱红与橙色系；样式在 `src/components/BorderGlow.css`，无额外 npm 依赖。

`Grainient` 也来自 React Bits（`https://reactbits.dev/r/Grainient-JS-CSS.json`），作为首屏下方「字带 + 个人经历」的环境背景。WebGL2 不可用时保留 CSS 径向渐变兜底；`prefers-reduced-motion` 下停止流动。

动效统一在 `src/useMotion.js` 注册，使用 **GSAP 3.15 + ScrollTrigger**：开场幕布与字标、首屏标题的遮罩/压缩归位、英文大标题先入场、卡片 stagger、图片 reveal 与桌面端轻微视差。所有入场只做一次，避免重复触发；移动端关闭视差。需要静态截图或打印时，在地址后加 `?static=1`，会移除开场层并跳过全部 GSAP 初始状态；系统开启 `prefers-reduced-motion` 时同样自动降级。

## 修改内容

编辑 `src/data.js` 即可完成大部分更新：

- `profile`：姓名、英文名、职位、邮箱、微信、电话、所在地、可接项目状态
- `stats`：经历区的四项数据（数值、后缀、标签）
- `roles`：工作与教育时间线
- `projects`：项目标题、年份、角色、简介、交付物、图片、标签；`gallery` 为可选内页数组，存在时弹窗自动切换为翻页模式
- `capabilities`：能力卡片
- `socials`：社交链接（当前为空）

新增或改写文案后，记得重新生成中文字体子集，否则新字会回退到系统字体。

## 图片与视频

替换 `public/media/` 下的文件，保持文件名即可：

| 文件 | 比例 / 尺寸 | 用途 |
| --- | --- | --- |
| `project-01.webp` | 16:9（2400×1350） | 南瑞 2024 企业画册（卡片封面） |
| `nari-annual/01–19.webp` | 1800×1230 | 南瑞企业画册内页（封面、目录、17 组跨页） |
| `project-02.webp` | 16:9（2400×1350） | 易思达 产品视觉线（卡片封面） |
| `eastar-manual/01–09.webp` | 1200×1600 | 易思达产品手册内页（3 张封面 + 6 张产品页） |
| `study-fold.webp` | 4:3（1600×1200） | 折页与单页卡片封面（生成稿） |
| `fold-leaf/01–06.webp` | 1600×1050 | 折页与单页真实项目页 |
| `study-poster.webp` | 4:3（1600×1200） | 海报与展架卡片封面（生成稿） |
| `poster-display/01–10.webp` | 16:9（1600×900） | 海报与展架真实项目页 |
| `study-logo.webp` | 4:3（1600×1200） | Logo 与标识卡片封面（生成稿） |
| `logo-identity/01–07.webp` | 16:9（1600×900） | Logo 与标识真实项目页 |
| `study-ecommerce.webp` | 4:3（1600×1200） | 电商详情页卡片封面（生成稿） |
| `ecommerce-detail/01–07.webp` | 3:4（1200×1600） | 电商详情页真实项目页 |
| `portrait-original.png` | 1424×1522 | 个人肖像（用户原图，未调色） |
| `hero.mp4` | 16:9（1280×720） | 首页背景视频（无声循环，延迟加载） |
| `hero-poster.jpg` | 16:9 | 视频封面 |

### 素材说明

- 肖像使用用户提供的棚拍原图，未做调色；只在 4:5 画框内由 `object-fit: cover` 做裁切。
- 两张项目图是**按真实项目信息设计的展示样机**，不是项目原文件的截图。替换成真实画册内页、手册封面后，可信度会更高。
- 四个方向板块的**卡片封面**仍使用生成的方向稿（`study-*.webp`），点开后的**内页**已替换为真实项目页。`ProjectModal` 的翻页与放大交互会自动读取新增的 `gallery`。
- `nari-annual/` 按 `01`–`19` 排序：01 封面、02 目录、03–19 内页跨页。弹窗支持左右翻页、键盘方向键翻页，点击图片可放大；替换时保持两位数字命名即可。
- `hero.mp4` 是用户提供的灰白粒子网络素材，仅作背景氛围，不代表个人作品。
- 建议项目图保留卡片比例，重要文字不要贴边，避免被 `object-fit: cover` 裁切。

## 首页视频

`hero.mp4` 为 1280×720、30fps、10 秒循环，约 1.4 MB（从 3840×2160 源片前 10 秒转码，去除音轨）。首屏先显示 `hero-poster.jpg`，视频在约 1.2 秒后通过 `requestIdleCallback` 延迟加载，避免与首屏文字、字体争带宽。替换时建议：

- 10–20 秒循环，首尾帧一致
- 暗色、低对比，画面细节不要压过标题
- 720p 对暗色遮罩背景已足够；竖版或非 16:9 素材会被 `object-fit: cover` 裁切
- H.264，`-crf 28–30`，目标控制在 2 MB 内，保留 `-movflags +faststart`

## 字体

中文使用 Noto Sans SC / Noto Serif SC 子集（`public/fonts/*.woff2`，共约 360 KB），避免首屏加载十几 MB 的完整字体。

首页字标使用 **Archivo Black**（`public/fonts/ArchivoBlack.woff2`，约 18 KB，SIL Open Font License），只包含拉丁字形，不参与中文子集化。改 `--poster` 可替换成其他超粗无衬线字体。Bodoni Moda 仍保留为 `--didone` 备选，但当前首屏未使用，因此没有预加载。

修改文案后，在项目根目录 `E:\dsh练习\shejishi` 执行：

```bash
node tools/subset_fonts.mjs
```

脚本会扫描 `site/src` 与 `site/index.html` 中出现过的字符。未包含的字符会回退到系统字体，通常不影响阅读，但字形会有细微差异。

## 设计系统

- 背景：`#060607`，次级背景 `#08080a`
- 主文字：`#f1eee8`，弱化文字 `#8e8b85`
- 强调色：`#e8401f`（取自首屏字标），用于状态点、编号、hover 和按钮反色
- 内容宽度：`min(100% - 96px, 1700px)`
- 标题：拉丁海报字标 Archivo Black；中文 Noto Sans SC；衬线强调 Noto Serif SC；标签 Consolas
- 细节：噪点、细网格、非对称项目排版、自定义光标、滚动揭示、数字滚动

## 素材与 PDF 脚本（可选）

这些脚本不是站点运行依赖，保留用于复现或替换素材：

- `tools/extract_pdf.mjs`：按版面坐标提取 PDF 文本
- `tools/render_pdf.mjs` / `extract_pdf_images.mjs`：渲染页面、导出内嵌图片
- `tools/make_work_covers.py`：按卡片比例生成两张项目展示图
- `tools/make_study_covers.py`：生成折页 / 海报展架 / Logo / 电商详情页方向稿
- `tools/prepare_nari_gallery.py`：按命名顺序整理南瑞画册 19 张内页
- `tools/prepare_eastar_gallery.py`：把 9 张易思达手册页统一为 1200×1600
- `tools/prepare_fold_gallery.py`：把 6 张折页样机统一为 1600×1050
- `tools/prepare_logo_gallery.py`：把 7 张 Logo 项目页统一为 1600×900
- `tools/prepare_poster_gallery.py`：把 10 张海报页统一为 1600×900
- `tools/prepare_ecommerce_gallery.py`：把 7 张电商详情页统一为 1200×1600
- `tools/make_video.py`：生成首页循环视频
- `tools/subset_fonts.mjs`：中文字体子集化

## 后续可加

- 项目详情独立路由（当前为弹窗）
- 更多项目与筛选
- 中英双语切换
- 简历 PDF 下载
- 替换为真实作品扫描件 / 现场照片
