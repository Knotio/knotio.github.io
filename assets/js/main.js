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

  // 目录生成 / table of contents generation
  function initToc() {
    var nav = document.getElementById("toc");
    var container = document.querySelector(".toc-sidebar");
    if (!nav || !container) {
      return;
    }

    var headings = document.querySelectorAll(".card h2, .card h3");
    if (headings.length === 0) {
      container.style.display = "none";
      return;
    }

    var list = document.createElement("ol");
    list.className = "toc-list";
    var count = 0;

    Array.prototype.forEach.call(headings, function (heading) {
      // 中文标题无自动 id，补一个稳定 id / generate stable id for non-ASCII headings
      if (!heading.id) {
        heading.id = "toc-" + (++count);
      }
      var item = document.createElement("li");
      item.className =
        "toc-item toc-level-" + heading.tagName.charAt(1).toLowerCase();
      var link = document.createElement("a");
      link.href = "#" + heading.id;
      link.textContent = heading.textContent;
      item.appendChild(link);
      list.appendChild(item);
    });

    nav.appendChild(list);

    var links = document.querySelectorAll("#toc a");
    function onScroll() {
      var currentId = "";
      Array.prototype.forEach.call(headings, function (h) {
        if (h.getBoundingClientRect().top <= 120) {
          currentId = h.id;
        }
      });
      Array.prototype.forEach.call(links, function (link) {
        var isActive = link.getAttribute("href") === "#" + currentId;
        link.parentNode.classList.toggle("active", isActive);
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // 返回顶部 / back to top
  function initBackToTop() {
    var btn = document.getElementById("back-to-top");
    if (!btn) {
      return;
    }
    window.addEventListener(
      "scroll",
      function () {
        btn.classList.toggle("show", window.scrollY > 300);
      },
      { passive: true }
    );
    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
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