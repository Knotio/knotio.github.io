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

  if (typeof window.mermaid !== "undefined") {
    window.mermaid.initialize({
      startOnLoad: false,
      theme: "default",
    });
    renderMermaid();
  }
})();