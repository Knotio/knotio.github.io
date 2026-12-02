# Knotio Pages

本仓库是 Knotio 组织的 GitHub Pages 站点（组织站点），基于 Jekyll 构建，作为项目的 Pages 目录独立管理。

> 本目录位于主仓库 `Knotio/knotio` 的工作区内，但自身是**独立 git 仓库**（`docs/.git`，
> 远程 `https://github.com/Knotio/knotio.github.io.git`）的本地工作副本。
> 主仓库 `.gitignore` 已忽略 `docs/`，因此本目录**不随主仓库提交**，也不在主仓库 PR 中维护。

- 站点地址：`https://knotio.github.io/`
- 仓库地址：`https://github.com/Knotio/knotio.github.io.git`

## 技术栈

- 静态站点生成器：[Jekyll](https://jekyllrb.com/)
- 主题：[jekyll-theme-chirpy](https://github.com/cotes2020/jekyll-theme-chirpy)，在 `_config.yml` 中通过 `theme` 指定，依赖见 `Gemfile`

## 为什么需要 GitHub Actions 构建

Chirpy 需要 Jekyll 4+，而 GitHub Pages 的原生 Jekyll 构建使用 3.9 版本，两者不兼容。因此本仓库通过 `.github/workflows/pages-deploy.yml` 使用 GitHub Actions 构建并部署，站点来源需设置为「GitHub Actions」。

## 目录结构

```text
docs/
  _config.yml                 Jekyll 配置（主题、语言、站点信息）
  Gemfile                     Chirpy 主题与本地预览依赖
  .github/workflows/
    pages-deploy.yml          构建并部署到 GitHub Pages
  index.html                  首页（简体中文，默认语言）
  en/
    index.html                English homepage
  README.md                   本说明文件
```

## 多语言约定

- 默认语言（根目录）为**简体中文**（`lang: zh-CN`）。
- 其他语言按目录划分：`/<lang>/`，例如 `/en/`（英语）。
- 新增语言：新建对应目录（如 `/ja/`）并放置 `index.html`，在页面顶部维护语言切换链接即可。

## 主题（深色 / 浅色）

Chirpy 主题内置深色 / 浅色模式：

- `_config.yml` 中 `theme_mode` 留空时，默认**跟随系统**（`prefers-color-scheme`）。
- 用户可在侧边栏切换，选择会由 Chirpy 自动记忆。

## 本地预览

```sh
bundle install
bundle exec jekyll serve
```

访问 `http://localhost:4000/` 预览。

## 发布

1. 推送 `master` 分支即触发 `.github/workflows/pages-deploy.yml`。
2. 在仓库 Settings → Pages 中，将「Source」设置为 **GitHub Actions**（首次需手动设置一次）。