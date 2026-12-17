# Jupiter The Warlock - Personal Website

> 深空控制台风格个人网站 | Indie Game Developer's Personal Website

正式网址：https://jupiterthewarlock.com 。同一仓库还包含独立游戏站 [games-site](games-site/README.md)（https://games.jupiterthewarlock.com）。

## 风格

- 深空控制台，叠在三站共享的虚空水母场景之上；品牌橙负责主要按钮与开发状态，场景紫负责分区编号等次要强调。
- 正文用品牌无衬线字体，导航、标签和元信息用系统等宽字体，不加载网络字体。
- 设计约定见 [.impeccable.md](.impeccable.md)，项目规则见 [AGENTS.md](AGENTS.md)。

## 技术栈

Next.js 14.2（静态导出）、TypeScript、Tailwind CSS 3.4，部署在 Cloudflare Pages + Pages Functions。

```
personal-website/
├── app/
│   ├── [locale]/          # 四语言页面（首页、animations 占位页）
│   ├── content/           # 原始内容与链接
│   ├── i18n/              # 语言配置、译文、元信息、跳转逻辑
│   ├── robots.ts / sitemap.ts
├── components/            # 页面与布局组件
├── functions/_middleware.ts  # Pages 上的语言跳转与旧路径 301
├── middleware.ts          # 仅供 next dev 本地语言跳转
├── games-site/            # 独立游戏站（另一个 Pages 项目）
├── public/                # 静态资源；junkyard-scene/ 由品牌工具生成
├── scripts/               # 构建后处理（404 页、游戏站产物）
└── tests/                 # 单元测试与上线检查
```

## 开发

```bash
npm ci
npm run dev          # 本地开发
npm test             # 本地化与跳转单元测试
npm run build        # 静态导出到 out/，并生成品牌 404 页
npm start            # Pages 本地预览 http://localhost:3456
npm run test:site    # 另开终端，检查四语言页面、跳转、404、图标与 SEO 文件
```

`test:site` 默认访问 `http://localhost:3456`，可用 `TEST_BASE_URL` 改为预览或正式站。游戏站对应 `npm run build:games`、`npm run start:games`（8096）和 `npm run test:games`。

## 部署

- 两个 Pages 项目都连接 GitHub `JupiterTheWarlock/personal-website` 的 `main`，推送即自动构建：
  - `jupiterthewarlock`：构建 `npm run build`，输出 `out`，Node.js 22。
  - `jupiter-games`：根目录 `games-site`，构建 `npm run build`，输出 `out`。
- 需要手动发布时，先构建验证，再运行 `npm run deploy` / `npm run deploy:games`（Wrangler 需本机登录）。凭据、`.wrangler/` 和构建产物不提交。
- 旧 `jthewl.cc`、`www.jthewl.cc` 的 301 在 Cloudflare 保留。2026-12-17 起仓库不再保留 Vercel 配置。

`public/_routes.json` 让四语言静态页、Next 资源、背景、图片和网站图标直接由 Pages 提供，其他请求进入 Function 做语言判断或旧路径跳转。没有全站 SPA 回退，未知页面返回 `scripts/prepare-site.mjs` 生成的四语言 404 页（`noindex`）。

`public/_headers`：`/_next/static/*` 长期缓存；背景模型、three.js 供应商文件、`/images/*` 和网站图标缓存一周。替换这些文件时改用新文件名，或接受访客最多一周后才看到新图。

## 工具菜单与外部站点

顶部“工具”下拉链接聚光灯 2026 gamejam 排行榜（spotlight 子域名）、美术风格图鉴和星空生成器，菜单文案支持四种语言。两个美术图鉴已迁到独立子域名：旧地址 `/gameartstyle/` 301 到 https://mygamesartstyle.jupiterthewarlock.com ，`/art-inspiration/` 301 到 https://73artstyles.jupiterthewarlock.com ，深层路径和查询参数保留。图鉴源码在各自仓库维护，本仓库不再保存快照。

## 游戏入口

《AAA下水道清理大王》的[网页版试玩](https://clogfather.jupiterthewarlock.com/)由游戏工程独立发布。首屏、作品卡片按语言直达 /zh/、/zh-tw/、/en/ 或 /ja/；中、英、日三张主胶囊图和图标取自试玩站的发布文件，简繁中文共用中文图。主站旧介绍页 `/<语言>/games/aaa-sewer-king/` 由 `public/_redirects` 301 到对应语言试玩；两个站的旧 `/play/` 地址 301 到试玩站首页。旧版 0.3.6 网页运行壳及其 R2 发布脚本已于 2026-12-17 删除。

## 分享卡片与图标

主站各语言共用英文名片模式的 1200 × 630 截图 `public/images/social/home-card-en.jpg`，卡片标题与描述随链接语言切换。该封面在名片模式基础上将文字和场景取景下移约 25 像素，并稍微压暗简介背后的背景，这些调整只用于分享封面。更新时打开英文首页，按 Alt + 反引号键切入名片模式，隐藏导航和作品列表后截图，压缩为 JPG 并保留文件名，或同时修改 `app/i18n/metadata.ts`。游戏站使用与试玩页一致的主胶囊图。

网站图标（`favicon.ico`、`icon.png`、`apple-touch-icon.png`）和页面头像 `public/images/avatar.jpg` 由个人头像 `https://cfr2cdn.jthewl.cc/头像.jpg` 缩小生成；更换头像时一并重新生成。

## 多语言

支持简体中文、繁体中文、英语、日语。导航栏使用语言下拉选框；界面、项目标题与描述、笔记摘录以及页面元信息一起切换。

- 首次访问无语言前缀的首页：先看浏览器语言，浏览器语言不在四种语言内时按 Cloudflare 访问地区，最终使用英语。
- 手动选择会保存一年，优先于以上判断；直接打开某个语言的链接时尊重该链接。
- 切换语言保留当前子页面、查询参数与锚点。自动跳转使用 `private, no-store`，避免公共缓存固定访客的语言。
- 原始内容和链接在 `app/content/home.ts`，译文在 `app/i18n/messages/`，通过稳定 ID 关联。缺译时逐字段回退英语，再回退原始内容。
- `/<语言>/animations/` 是尚无内容的占位页，设置了 `noindex`，不进入 sitemap。

## 链接

- **X**: https://x.com/JupiterTheWL
- **GitHub**: https://github.com/JupiterTheWarlock
- **itch.io**: https://jupiter-the-warlock.itch.io/
- **Makerworld**: https://makerworld.com.cn/zh/@JtheWL
- **博客**: https://blog.jupiterthewarlock.com

## 许可

© 2025–2026 Jupiter The Warlock. All rights reserved.
