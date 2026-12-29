/* Non-invasive embed bridge for Lingua Medica inside ClinContour (/latin).
   When opened standalone (without ?embedded=1), does nothing.
   Preserves 100% of Lingua Medica features, audio, RU/EN, and localStorage['latin_aphorisms_v2']. */
(function () {
  'use strict';

  var params = new URLSearchParams(window.location.search);
  var isEmbedded = params.get('embedded') === '1';
  if (!isEmbedded) return;

  document.documentElement.dataset.embedded = '1';

  // Hide redundant brand medallion and duplicate theme button (theme syncs with ClinContour topbar);
  // keep ALL 5 subject tabs, search Ctrl+K, mastery ring, RU/EN, and Settings intact.
  var style = document.createElement('style');
  style.textContent = [
    'html[data-embedded="1"] .lm-brand { display: none !important; }',
    'html[data-embedded="1"] #btn-toggle-theme { display: none !important; }',
    'html[data-embedded="1"] .lm-header { border-top: 0; }',
    'html[data-embedded="1"] .lm-top-row { justify-content: flex-end; min-height: 36px; padding-top: 2px; padding-bottom: 2px; }',
    '@media (min-width: 1024px) {',
    '  html[data-embedded="1"] .lm-header-inner { justify-content: space-between; min-height: 52px; }',
    '  html[data-embedded="1"] .lm-nav { order: 1; }',
    '  html[data-embedded="1"] .lm-top-actions { order: 2; }',
    '}'
  ].join('\n');
  document.head.appendChild(style);

  function readParentTheme() {
    try {
      var t = window.localStorage.getItem('ffm-theme');
      if (t === 'dark' || t === 'light') return t;
    } catch (e) {}
    return null;
  }

  function applyThemeFromParent(theme) {
    if (theme !== 'dark' && theme !== 'light') return;
    var current = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    if (current === theme) return;
    var btn = document.getElementById('btn-toggle-theme');
    if (btn) {
      btn.click();
    } else {
      if (theme === 'dark') document.documentElement.dataset.theme = 'dark';
      else delete document.documentElement.dataset.theme;
    }
  }

  function notifyParent() {
    if (window.parent === window) return;
    try {
      var activeTabBtn = document.querySelector('#primary-nav .lm-nav-tab.is-active');
      var activeTab = activeTabBtn ? activeTabBtn.getAttribute('data-tab') : 'learn';
      var theme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
      window.parent.postMessage(
        { type: 'lingua:state', theme: theme, tab: activeTab },
        window.location.origin
      );
    } catch (e) {}
  }

  // Sync theme from ClinContour header messages
  window.addEventListener('message', function (event) {
    if (event.origin !== window.location.origin) return;
    var data = event.data;
    if (!data || typeof data !== 'object') return;
    if (data.type === 'clincontour:theme') {
      applyThemeFromParent(data.theme);
    }
  });

  // Observe theme changes triggered inside Lingua Medica (button or Settings sheet)
  var themeObserver = new MutationObserver(function () {
    notifyParent();
  });
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme']
  });

  function applyDeepLinks() {
    var parentTheme = readParentTheme();
    if (parentTheme) applyThemeFromParent(parentTheme);

    var targetTab = params.get('tab');
    if (targetTab) {
      var tabBtn = document.querySelector('#primary-nav button[data-tab="' + targetTab + '"]');
      if (tabBtn && !tabBtn.classList.contains('is-active')) {
        tabBtn.click();
      }
    }

    var targetSem = params.get('sem');
    if (targetSem) {
      var semBtn = document.querySelector('#semester-pills button[data-sem="' + targetSem + '"]');
      if (semBtn && !semBtn.classList.contains('is-active')) {
        semBtn.click();
      }
    }

    var targetLang = params.get('lang');
    if (targetLang === 'en' || targetLang === 'ru') {
      var currentLang = document.documentElement.dataset.lang === 'en' ? 'en' : 'ru';
      var langBtn = document.getElementById('btn-toggle-lang');
      if (langBtn && currentLang !== targetLang) {
        langBtn.click();
      }
    }

    var targetId = params.get('id');
    if (targetId && /^\d+$/.test(targetId)) {
      var searchInput = document.getElementById('learn-search');
      if (searchInput) {
        searchInput.value = '#' + targetId;
        searchInput.dispatchEvent(new Event('input', { bubbles: true }));
      }
    }

    notifyParent();
  }

  // Notify parent on tab switches & card status updates so URL & platform summary stay live
  document.addEventListener('click', function (event) {
    var el = event.target && event.target.closest ? event.target.closest('button') : null;
    if (!el) return;
    if (el.matches('.lm-nav-tab, .lm-head-act, #fc-mark-mastered, #fc-mark-review, #btn-toggle-theme')) {
      setTimeout(notifyParent, 60);
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      setTimeout(applyDeepLinks, 50);
    });
  } else {
    setTimeout(applyDeepLinks, 50);
  }
})();
