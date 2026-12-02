# Knotio Pages

本仓库是 Knotio 组织的 GitHub Pages 站点（组织站点），基于 Jekyll 构建，作为项目的 Pages 目录独立管理。

> 本目录位于主仓库 `Knotio/knotio` 的工作区内，但自身是**独立 git 仓库**（`docs/.git`，
> 远程 `https://github.com/Knotio/knotio.github.io.git`）的本地工作副本。
> 主仓库 `.gitignore` 已忽略 `docs/`，因此本目录**不随主仓库提交**，也不在主仓库 PR 中维护。

- 站点地址：`https://knotio.github.io/`
- 仓库地址：`https://github.com/Knotio/knotio.github.io.git`

## 技术栈

- 静态站点生成器：[Jekyll](https://jekyllrb.com/)（GitHub Pages 原生版本 3.9）
- 依赖：[github-pages](https://github.com/github/pages-gem) 官方 gem，见 `Gemfile`
- 主题：**自定义 NexT 风格极简主题**（`_layouts/` + `_includes/` + `assets/css/style.css`），无需任何第三方 gem 主题

## 为什么兼容 GitHub Pages 原生构建

本仓库只使用 GitHub Pages 官方 `github-pages` gem 内置的能力：

- Markdown 处理器：`kramdown` + `GFM` 输入
- 代码高亮：`rouge`
- 白名单插件：`jekyll-sitemap`、`jekyll-feed`
- 主题：自定义 `_layouts/default.html` 全局布局，无外部主题依赖

因此站点**无需 GitHub Actions**，可直接由 GitHub Pages 原生 Jekyll 构建，站点来源设置为「Deploy from a branch」。

## 目录结构

```text
docs/
  _config.yml                 Jekyll 配置（站点信息、kramdown、默认布局）
  Gemfile                     官方 github-pages 依赖
  _layouts/
    default.html              全局布局（侧边栏 + 主内容 + 页脚 + 主题切换）
    page.html                 页面布局
  _includes/
    head.html                 元信息、favicon、主题初始化脚本
    sidebar.html              站点信息 + 导航 + 语言切换
    footer.html               页脚
  assets/
    css/style.css             全局样式（NexT 风格、卡片、深色模式）
    js/main.js                主题切换、Mermaid 渲染
    img/avatar.png            头像
    img/favicons/             favicon 图标
  index.md                    首页（简体中文，默认语言）
  about.md                    关于页（简体中文，含 Mermaid 架构图）
  en/
    index.md                  English homepage
    about.md                  English about page
  404.md                      自定义 404 页面
  README.md                   本说明文件
```

## 多语言约定

- 默认语言（根目录）为**简体中文**（`lang: zh-CN`）。
- 其他语言按目录划分：`/<lang>/`，例如 `/en/`（英语）。
- 新增语言：新建对应目录（如 `/ja/`）并放置 `index.md`，`_config.yml` 的 `defaults` 会自动为其设置语言，侧边栏会自动分组导航。

## 如何新增页面（只需专注 Markdown）

任意 `.md` 文件只需在 front matter 中声明 `title`、`order`（导航排序）、`permalink`（可选），即可自动获得页面布局，并出现在对应语言的侧边栏导航中：

```markdown
---
title: 我的页面
order: 3
---

正文 Markdown……
```

- `order` 控制侧边栏排序，不写则不出现在导航中（适合 404 等页面）。
- 需要渲染 Mermaid 图时，在 front matter 加 `mermaid: true`，正文用 ````` ```mermaid ````` 代码块即可。

## 主题（深色 / 浅色）

自定义主题内置深色 / 浅色模式：

- 默认浅色；首次访问读取 `localStorage` 记忆，否则浅色。
- 用户可在侧边栏「主题」按钮切换，选择会保存在 `localStorage`。

## 本地预览

```sh
bundle install
bundle exec jekyll serve
```

访问 `http://localhost:4000/` 预览。

## 发布

1. 在仓库 Settings → Pages 中，将「Source」设置为 **Deploy from a branch**，分支选择 `master`、目录 `/ (root)`。
2. 推送 `master` 分支即由 GitHub Pages 原生 Jekyll 自动构建部署，无需任何自定义工作流。