# Knotio Pages

本仓库是 Knotio 组织的 GitHub Pages 站点（组织站点），基于 Jekyll 构建，作为项目的 Pages 目录独立管理。

- 站点地址：`https://knotio.github.io/`
- 仓库地址：`https://github.com/Knotio/knotio.github.io.git`

## 技术栈

- 静态站点生成器：[Jekyll](https://jekyllrb.com/)
- 主题：[jekyll-theme-cayman](https://github.com/pages-themes/cayman)，在 `_config.yml` 中通过 `theme` 指定

## 目录结构

```text
docs/
  _config.yml       Jekyll 配置（含主题与站点信息）
  Gemfile           本地预览依赖（github-pages gem）
  index.md          首页（简体中文，默认语言）
  en/
    index.md        English homepage
  README.md         本说明文件
```

## 多语言约定

- 默认语言（根目录）为**简体中文**。
- 其他语言按目录划分：`/<lang>/`，例如 `/en/`（英语）。
- 新增语言：新建对应目录（如 `/ja/`）并放置 `index.md`，在页面顶部维护语言切换链接即可。

## 本地预览

```sh
bundle install
bundle exec jekyll serve
```

访问 `http://localhost:4000/` 预览。

## 发布

本仓库作为组织站点发布在根路径 `https://knotio.github.io/`，推送 `master` 分支即触发 GitHub Pages 构建。