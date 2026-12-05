/* ==========================================================================
   IIT-JEE Chemistry Master Notes — Shared Script
   All globals prefixed with chemApp; all localStorage keys start with chem_.
   ========================================================================== */
(function () {
  "use strict";

  var CHEM_THEME_KEY = "chem_theme";
  var CHEM_PROGRESS_KEY = "chem_completed_chapters";
  var CHEM_TOTAL_CHAPTERS = 33;

  function chemGetTheme() {
    try {
      return localStorage.getItem(CHEM_THEME_KEY) || "light";
    } catch (e) {
      return "light";
    }
  }

  function chemApplyTheme(theme) {
    document.documentElement.setAttribute("data-chem-theme", theme);
    try {
      localStorage.setItem(CHEM_THEME_KEY, theme);
    } catch (e) {}
    var btn = document.getElementById("chem-theme-toggle");
    if (btn) {
      btn.textContent = theme === "dark" ? "☀️ Light" : "🌙 Dark";
    }
  }

  function chemToggleTheme() {
    var current = document.documentElement.getAttribute("data-chem-theme") || "light";
    chemApplyTheme(current === "dark" ? "light" : "dark");
  }

  function chemGetCompleted() {
    try {
      var raw = localStorage.getItem(CHEM_PROGRESS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function chemSetCompleted(map) {
    try {
      localStorage.setItem(CHEM_PROGRESS_KEY, JSON.stringify(map));
    } catch (e) {}
  }

  function chemToggleChapterDone(chapterId) {
    var map = chemGetCompleted();
    map[chapterId] = !map[chapterId];
    if (!map[chapterId]) delete map[chapterId];
    chemSetCompleted(map);
    chemUpdateProgressUI();
    return !!map[chapterId];
  }

  function chemUpdateProgressUI() {
    var map = chemGetCompleted();
    var count = Object.keys(map).length;
    var pct = Math.round((count / CHEM_TOTAL_CHAPTERS) * 100);

    var textEl = document.getElementById("chem-overall-progress-text");
    var barEl = document.getElementById("chem-overall-progress-bar");
    if (textEl) textEl.textContent = count + " / " + CHEM_TOTAL_CHAPTERS + " Chapters (" + pct + "%)";
    if (barEl) barEl.style.width = pct + "%";

    var chapBtn = document.getElementById("chem-mark-done-btn");
    if (chapBtn) {
      var cid = chapBtn.getAttribute("data-chapter-id");
      var done = !!map[cid];
      chapBtn.textContent = done ? "✅ Completed" : "☐ Mark Chapter Complete";
      chapBtn.classList.toggle("chem-btn-primary", done);
    }

    var cards = document.querySelectorAll("[data-chem-card-id]");
    cards.forEach(function (card) {
      var id = card.getAttribute("data-chem-card-id");
      var badge = card.querySelector(".chem-card-status");
      if (badge) {
        badge.textContent = map[id] ? "✅ Done" : "Pending";
        badge.style.color = map[id] ? "#10b981" : "";
      }
    });
  }

  function chemBuildTOC() {
    var tocList = document.getElementById("chem-toc-list");
    var main = document.querySelector(".chem-main");
    if (!tocList || !main) return;
    if (tocList.children.length > 0) return;

    var headings = main.querySelectorAll("h2[id], h3[id]");
    headings.forEach(function (h) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = "#" + h.id;
      a.className = "chem-toc-link";
      a.textContent = h.textContent.trim();
      if (h.tagName === "H3") {
        a.style.paddingLeft = "1.25rem";
        a.style.fontSize = "0.79rem";
      }
      li.appendChild(a);
      tocList.appendChild(li);
    });
  }

  function chemToggleAllSolutions(openState) {
    var detailsList = document.querySelectorAll(".chem-details");
    detailsList.forEach(function (d) {
      if (openState) {
        d.setAttribute("open", "");
      } else {
        d.removeAttribute("open");
      }
    });
  }

  function chemRenderMath() {
    if (typeof window.renderMathInElement === "function") {
      try {
        window.renderMathInElement(document.body, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "\\[", right: "\\]", display: true },
            { left: "$", right: "$", display: false },
            { left: "\\(", right: "\\)", display: false }
          ],
          throwOnError: false,
          strict: false
        });
      } catch (e) {
        console.warn("KaTeX render warning:", e);
      }
    }
  }

  /**
   * Helper for interactive canvas simulations with Play/Pause/Reset.
   */
  function chemCreateSim(options) {
    var canvas = document.getElementById(options.canvasId);
    if (!canvas) return null;
    var ctx = canvas.getContext("2d");
    var running = options.autoStart !== false;
    var t = 0;
    var rafId = null;

    function resize() {
      var rect = canvas.parentElement.getBoundingClientRect();
      var w = Math.max(300, Math.floor(rect.width || options.width || 680));
      var h = options.height || 300;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { w: w, h: h };
    }

    var dims = resize();
    window.addEventListener("resize", function () {
      dims = resize();
      if (!running && options.draw) options.draw(ctx, dims.w, dims.h, t);
    });

    function tick() {
      if (running) {
        t += 0.016;
        if (options.draw) options.draw(ctx, dims.w, dims.h, t);
        rafId = requestAnimationFrame(tick);
      }
    }

    if (options.draw) options.draw(ctx, dims.w, dims.h, t);
    if (running) rafId = requestAnimationFrame(tick);

    return {
      play: function () {
        if (!running) {
          running = true;
          rafId = requestAnimationFrame(tick);
        }
      },
      pause: function () {
        running = false;
        if (rafId) cancelAnimationFrame(rafId);
      },
      toggle: function (btn) {
        if (running) {
          this.pause();
          if (btn) btn.textContent = "▶ Play";
        } else {
          this.play();
          if (btn) btn.textContent = "⏸ Pause";
        }
      },
      reset: function () {
        t = 0;
        if (options.onReset) options.onReset();
        if (options.draw) options.draw(ctx, dims.w, dims.h, t);
      },
      redraw: function () {
        if (options.draw) options.draw(ctx, dims.w, dims.h, t);
      }
    };
  }

  function chemInitIndexFilter() {
    var searchInput = document.getElementById("chem-search-input");
    var filterBtns = document.querySelectorAll("[data-chem-filter]");
    var cards = document.querySelectorAll("[data-chem-card-id]");
    if (!searchInput && filterBtns.length === 0) return;

    var activeCat = "all";

    function applyFilter() {
      var q = searchInput ? searchInput.value.trim().toLowerCase() : "";
      cards.forEach(function (card) {
        var cat = card.getAttribute("data-chem-cat");
        var text = card.textContent.toLowerCase();
        var matchCat = activeCat === "all" || cat === activeCat;
        var matchSearch = !q || text.indexOf(q) !== -1;
        card.style.display = matchCat && matchSearch ? "" : "none";
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", applyFilter);
    }

    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeCat = btn.getAttribute("data-chem-filter");
        filterBtns.forEach(function (b) { b.classList.remove("chem-btn-primary"); });
        btn.classList.add("chem-btn-primary");
        applyFilter();
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    chemApplyTheme(chemGetTheme());
    chemBuildTOC();
    chemUpdateProgressUI();
    chemInitIndexFilter();
    chemRenderMath();

    var themeBtn = document.getElementById("chem-theme-toggle");
    if (themeBtn) themeBtn.addEventListener("click", chemToggleTheme);

    var doneBtn = document.getElementById("chem-mark-done-btn");
    if (doneBtn) {
      doneBtn.addEventListener("click", function () {
        chemToggleChapterDone(doneBtn.getAttribute("data-chapter-id"));
      });
    }

    var expandBtn = document.getElementById("chem-expand-all");
    if (expandBtn) {
      expandBtn.addEventListener("click", function () { chemToggleAllSolutions(true); });
    }
    var collapseBtn = document.getElementById("chem-collapse-all");
    if (collapseBtn) {
      collapseBtn.addEventListener("click", function () { chemToggleAllSolutions(false); });
    }
  });

  window.chemApp = {
    toggleTheme: chemToggleTheme,
    toggleChapterDone: chemToggleChapterDone,
    createSim: chemCreateSim,
    renderMath: chemRenderMath,
    toggleAllSolutions: chemToggleAllSolutions
  };
})();
