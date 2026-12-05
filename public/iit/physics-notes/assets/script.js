/* ==========================================================================
   IIT-JEE Physics Master Notes — Interactive Script
   - Theme Toggle (Dark/Light)
   - Sticky Sidebar TOC Scrollspy & Mobile Drawer
   - Reading Progress Bar & Chapter Completion Tracking (localStorage)
   - Collapsible Solutions & Hints
   - KaTeX Auto-Render Initialization
   - Canvas Animation Loop Helper
   ========================================================================== */

(function () {
  const STORAGE_THEME = 'iit_physics_theme';
  const STORAGE_DONE = 'iit_physics_completed_chapters';

  // 1. Theme initialization & toggle
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_THEME, theme);
    const btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.textContent = theme === 'dark' ? '☀️ Light' : '🌙 Dark';
    }
  }

  const savedTheme = localStorage.getItem(STORAGE_THEME) || 'light';
  applyTheme(savedTheme);

  window.addEventListener('DOMContentLoaded', () => {
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const cur = document.documentElement.getAttribute('data-theme') || 'light';
        applyTheme(cur === 'dark' ? 'light' : 'dark');
      });
    }

    // 2. Mobile TOC toggle
    const tocBtn = document.getElementById('mobile-toc-btn');
    const sidebar = document.getElementById('sidebar-toc');
    if (tocBtn && sidebar) {
      tocBtn.addEventListener('click', () => {
        sidebar.classList.toggle('open');
      });
      sidebar.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => sidebar.classList.remove('open'));
      });
    }

    // 3. Auto-build TOC if #toc-list is empty, and attach scrollspy
    const tocList = document.getElementById('toc-list');
    const contentEl = document.querySelector('.content');
    if (tocList && contentEl) {
      if (tocList.children.length === 0) {
        const headings = contentEl.querySelectorAll('h2, h3');
        headings.forEach((h, idx) => {
          if (!h.id) h.id = 'sec-' + idx;
          const li = document.createElement('li');
          const a = document.createElement('a');
          a.href = '#' + h.id;
          a.textContent = h.textContent;
          if (h.tagName === 'H3') a.classList.add('toc-sub');
          li.appendChild(a);
          tocList.appendChild(li);
        });
      }

      const tocLinks = Array.from(tocList.querySelectorAll('a'));
      const targets = tocLinks
        .map((a) => document.getElementById(a.getAttribute('href').slice(1)))
        .filter(Boolean);

      function updateScrollSpy() {
        const scrollY = window.scrollY + 120;
        let activeIdx = 0;
        for (let i = 0; i < targets.length; i++) {
          if (targets[i].offsetTop <= scrollY) activeIdx = i;
        }
        tocLinks.forEach((l, i) => l.classList.toggle('active', i === activeIdx));

        // Reading progress bar
        const bar = document.getElementById('read-progress-bar');
        if (bar) {
          const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
          const pct = maxScroll > 0 ? Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)) : 0;
          bar.style.width = pct.toFixed(1) + '%';
        }
      }
      window.addEventListener('scroll', updateScrollSpy, { passive: true });
      updateScrollSpy();
    }

    // 4. Collapsible Solution / Hint buttons
    document.querySelectorAll('.sol-toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        const body = btn.nextElementSibling;
        if (!body) return;
        const isOpen = body.classList.toggle('open');
        const labelOpen = btn.getAttribute('data-open-label') || 'Hide Solution';
        const labelClosed = btn.getAttribute('data-closed-label') || 'Show Solution';
        btn.textContent = isOpen ? labelOpen : labelClosed;
      });
    });

    // 5. Chapter Completion Tracking
    const completeBtn = document.getElementById('mark-complete-btn');
    const chapterId = document.body.getAttribute('data-chapter-id');
    function getCompleted() {
      try {
        return JSON.parse(localStorage.getItem(STORAGE_DONE) || '[]');
      } catch {
        return [];
      }
    }
    function setCompleted(list) {
      localStorage.setItem(STORAGE_DONE, JSON.stringify(list));
    }
    if (completeBtn && chapterId) {
      const renderCompleteBtn = () => {
        const done = getCompleted().includes(chapterId);
        completeBtn.textContent = done ? '✅ Completed' : '☐ Mark Complete';
        completeBtn.classList.toggle('btn-done', done);
      };
      renderCompleteBtn();
      completeBtn.addEventListener('click', () => {
        let list = getCompleted();
        if (list.includes(chapterId)) {
          list = list.filter((x) => x !== chapterId);
        } else {
          list.push(chapterId);
        }
        setCompleted(list);
        renderCompleteBtn();
      });
    }

    // 6. KaTeX auto-render
    if (typeof window.renderMathInElement === 'function') {
      window.renderMathInElement(document.body, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '\\[', right: '\\]', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\(', right: '\\)', display: false },
        ],
        throwOnError: false,
      });
    }
  });

  // 7. Helper for Canvas Interactive Simulations
  window.createPhysicsSim = function (canvasId, drawFn) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return null;
    const ctx = canvas.getContext('2d');
    let running = false;
    let rafId = null;
    let t = 0;
    let lastTime = null;

    function frame(now) {
      if (lastTime === null) lastTime = now;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      if (running) t += dt;
      drawFn(ctx, canvas.width, canvas.height, t, dt);
      if (running) rafId = requestAnimationFrame(frame);
    }

    function renderOnce() {
      drawFn(ctx, canvas.width, canvas.height, t, 0);
    }

    return {
      play() {
        if (!running) {
          running = true;
          lastTime = null;
          rafId = requestAnimationFrame(frame);
        }
      },
      pause() {
        running = false;
        if (rafId) cancelAnimationFrame(rafId);
      },
      reset() {
        running = false;
        if (rafId) cancelAnimationFrame(rafId);
        t = 0;
        lastTime = null;
        renderOnce();
      },
      renderOnce,
      isRunning: () => running,
    };
  };
})();
