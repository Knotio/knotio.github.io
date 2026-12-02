# GitHub Pages 原生 Jekyll 依赖 / native GitHub Pages Jekyll dependency
# 本地预览：`bundle install && bundle exec jekyll serve`
# Local preview: `bundle install && bundle exec jekyll serve`
source "https://rubygems.org"

gem "github-pages", group: :jekyll_plugins

# Windows 平台时区支持 / timezone support on Windows
platforms :mingw, :x64_mingw, :mswin, :jruby do
  gem "tzinfo", ">= 1", "< 3"
  gem "tzinfo-data"
end

gem "wdm", "~> 0.2.0", :platforms => [:mingw, :x64_mingw, :mswin]