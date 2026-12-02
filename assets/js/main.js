/* 站点交互脚本 / site interaction script */
(function () {
  "use strict";

  // 主题切换 / theme toggle
  function initThemeToggle() {
    var toggle = document.getElementById("theme-toggle");
    if (!toggle) {
      return;
    }
    toggle.addEventListener("click", function () {
      var current = document.documentElement.getAttribute("data-theme");
      var next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch (err) {
        // 忽略存储异常 / ignore storage errors
      }
    });
  }

  // 目录生成（h2/h3 层级编号）/ table of contents generation
  function initToc() {
    var nav = document.getElementById("toc");
    if (!nav) {
      return;
    }

    var headings = document.querySelectorAll(".post-card > h2, .post-card > h3");
    if (headings.length === 0) {
      var card = nav.parentNode;
      if (card) {
        card.style.display = "none";
      }
      return;
    }

    var list = document.createElement("ul");
    list.className = "toc-list";
    var h2Count = 0;
    var h3Count = 0;
    var autoId = 0;

    Array.prototype.forEach.call(headings, function (heading) {
      // 中文标题可能没有自动 id，补一个稳定 id / ensure a stable id exists
      if (!heading.id) {
        heading.id = "toc-" + (++autoId);
      }

      var number;
      if (heading.tagName === "H2") {
        h2Count += 1;
        h3Count = 0;
        number = h2Count + ".";
      } else {
        h3Count += 1;
        number = h2Count + "." + h3Count + ".";
      }

      var item = document.createElement("li");
      item.className = "toc-item toc-level-" + heading.tagName.charAt(1);
      var link = document.createElement("a");
      link.href = "#" + heading.id;
      link.textContent = number + " " + heading.textContent.trim();
      item.appendChild(link);
      list.appendChild(item);
    });

    nav.appendChild(list);

    var links = nav.querySelectorAll("a");

    // 滚动监听：高亮当前章节 / scrollspy highlighting
    function onScroll() {
      var current = null;
      Array.prototype.forEach.call(headings, function (heading) {
        if (heading.getBoundingClientRect().top <= 130) {
          current = heading;
        }
      });
      var atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      if (atBottom) {
        current = headings[headings.length - 1];
      }
      Array.prototype.forEach.call(links, function (link) {
        var isActive =
          current !== null && link.getAttribute("href") === "#" + current.id;
        link.parentNode.classList.toggle("active", isActive);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // 返回顶部（附带滚动百分比）/ back to top with scroll percent
  function initBackToTop() {
    var btn = document.getElementById("back-to-top");
    if (!btn) {
      return;
    }
    var percentEl = document.getElementById("scroll-percent");

    function update() {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var percent = max > 0 ? Math.round((window.scrollY / max) * 100) : 0;
      if (percentEl) {
        percentEl.textContent = percent + "%";
      }
      btn.classList.toggle("show", window.scrollY > 100);
    }

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    update();
  }

  // Mermaid 渲染 / mermaid rendering
  function renderMermaid() {
    var blocks = document.querySelectorAll(".language-mermaid");
    var index = 0;
    Array.prototype.forEach.call(blocks, function (block) {
      var source = block.textContent.trim();
      if (!source) {
        return;
      }
      var id = "knotio-mmd-" + (++index);
      window.mermaid
        .render(id, source)
        .then(function (result) {
          var wrapper = document.createElement("div");
          wrapper.className = "mermaid-render";
          wrapper.innerHTML = result.svg;
          block.parentNode.replaceChild(wrapper, block);
        })
        .catch(function () {
          // 渲染失败时保留原始代码块 / keep raw block on failure
        });
    });
  }

  initThemeToggle();
  initToc();
  initBackToTop();

  if (typeof window.mermaid !== "undefined") {
    window.mermaid.initialize({
      startOnLoad: false,
      theme: "default",
    });
    renderMermaid();
  }
})();