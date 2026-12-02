# Chirpy 主题依赖 / Chirpy theme dependency
# 本地预览：`bundle install && bundle exec jekyll serve`
# Local preview: `bundle install && bundle exec jekyll serve`
source "https://rubygems.org"

gem "jekyll-theme-chirpy", "~> 7.2", ">= 7.2.4"

group :test do
  gem "html-proofer", "~> 5.0"
end

# Windows 平台时区支持 / timezone support on Windows
platforms :mingw, :x64_mingw, :mswin, :jruby do
  gem "tzinfo", ">= 1", "< 3"
  gem "tzinfo-data"
end

gem "wdm", "~> 0.2.0", :platforms => [:mingw, :x64_mingw, :mswin]