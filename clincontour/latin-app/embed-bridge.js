/* Non-invasive embed bridge for Lingua Medica inside ClinContour (/latin).
   When opened standalone (without ?embedded=1), does nothing.
   Preserves 100% of Lingua Medica features, audio, RU/EN, and localStorage['latin_aphorisms_v2'].
   Visual parity fixes (DOT-CLINCONTOUR-VISUAL-REGRESSION-20261229-184334):
   - Zero empty left gap on mobile/tablet top row (shows clean compact subject label).
   - Zero double bottom bar on phones (<768px): moves .lm-bottom-bar inline inside #tab-learn
     so hide-Latin / hide-Translation controls remain 1-tap accessible while ClinContour's
     bottom platform bar is the single fixed dock.
   - Exact 1280px grid alignment on desktop with ClinContour header. */
(function () {
  'use strict';

  var params = new URLSearchParams(window.location.search);
  var isEmbedded = params.get('embedded') === '1';
  if (!isEmbedded) return;

  document.documentElement.dataset.embedded = '1';

  var style = document.createElement('style');
  style.textContent = [
    /* Hide duplicate brand medallion & duplicate theme button (synced with ClinContour header) */
    'html[data-embedded="1"] .lm-brand { display: none !important; }',
    'html[data-embedded="1"] #btn-toggle-theme { display: none !important; }',
    'html[data-embedded="1"] .lm-header { border-top: 0; background: var(--surface); border-bottom: 1px solid var(--border-soft); }',

    /* Clean compact subject indicator for <1024px so left half of .lm-top-row is NEVER an empty hole */
    'html[data-embedded="1"] .lm-embed-subject {',
    '  display: inline-flex;',
    '  align-items: baseline;',
    '  gap: 6px;',
    '  min-width: 0;',
    '  overflow: hidden;',
    '  white-space: nowrap;',
    '}',
    'html[data-embedded="1"] .lm-embed-subject-title {',
    '  font-family: var(--font-latin);',
    '  font-size: 14.5px;',
    '  font-weight: 700;',
    '  letter-spacing: -0.012em;',
    '  color: var(--ink);',
    '}',
    'html[data-embedded="1"] .lm-embed-subject-meta {',
    '  font-family: var(--font-ui);',
    '  font-size: 11px;',
    '  font-weight: 600;',
    '  color: var(--muted);',
    '  display: none;',
    '}',
    '@media (min-width: 480px) {',
    '  html[data-embedded="1"] .lm-embed-subject-meta { display: inline; }',
    '}',

    /* Mobile & Tablet (<1024px): balanced 2-row compact subheader */
    'html[data-embedded="1"] .lm-header-inner { padding-top: 3px; padding-bottom: 4px; gap: 3px; }',
    'html[data-embedded="1"] .lm-top-row { justify-content: space-between; align-items: center; min-height: 36px; padding-top: 0; padding-bottom: 0; gap: 8px; }',
    'html[data-embedded="1"] .lm-top-actions { gap: 2px; }',

    /* Desktop (>=1024px): single sleek 50px bar aligned to exact 1280px ClinContour header grid */
    '@media (min-width: 1024px) {',
    '  html[data-embedded="1"] .lm-wrap { max-width: 1280px; padding-left: 24px; padding-right: 24px; }',
    '  html[data-embedded="1"] .lm-embed-subject { display: none !important; }',
    '  html[data-embedded="1"] .lm-header-inner { justify-content: space-between; min-height: 52px; padding-top: 4px; padding-bottom: 4px; }',
    '  html[data-embedded="1"] .lm-nav { order: 1; }',
    '  html[data-embedded="1"] .lm-top-actions { order: 2; }',
    '}',

    /* Mobile (<768px): eliminate stacked double bottom bars by placing .lm-bottom-bar cleanly in flow */
    '@media (max-width: 767px) {',
    '  html[data-embedded="1"] .lm-main { padding-bottom: 24px; }',
    '  html[data-embedded="1"] .lm-bottom-bar.lm-embed-inline-bar {',
    '    position: static !important;',
    '    bottom: auto !important;',
    '    left: auto !important;',
    '    right: auto !important;',
    '    z-index: auto !important;',
    '    background: transparent !important;',
    '    border-top: 0 !important;',
    '    box-shadow: none !important;',
    '    padding: 0 0 10px !important;',
    '    transform: none !important;',
    '    contain: none !important;',
    '  }',
    '  html[data-embedded="1"] .lm-bottom-bar.lm-embed-inline-bar .lm-bottom-inner {',
    '    max-width: none;',
    '    padding: 0;',
    '  }',
    '  html[data-embedded="1"] .lm-bottom-bar.lm-embed-inline-bar .lm-bottom-btn {',
    '    min-height: 44px;',
    '    flex-direction: row;',
    '    gap: 6px;',
    '    padding: 6px 10px;',
    '    border-radius: 10px;',
    '    background: var(--surface);',
    '  }',
    '  html[data-embedded="1"] .lm-bottom-bar.lm-embed-inline-bar .lm-bb-state {',
    '    font-size: 11px;',
    '  }',
    '  html[data-embedded="1"] .lm-bottom-bar.lm-embed-inline-bar #bar-scroll-top,',
    '  html[data-embedded="1"] .lm-bottom-bar.lm-embed-inline-bar #btn-scroll-top {',
    '    display: none !important;',
    '  }',
    '  html[data-embedded="1"] .lm-hide-bar-tip { display: none !important; }',
    '  html[data-embedded="1"] .lm-audio-dock,',
    '  html[data-embedded="1"] .lm-resume-dock { bottom: 10px !important; }',
    '}'
  ].join('\n');
  document.head.appendChild(style);

  function mountSubjectLabel() {
    var topRow = document.querySelector('.lm-top-row');
    if (!topRow || topRow.querySelector('.lm-embed-subject')) return;
    var label = document.createElement('div');
    label.className = 'lm-embed-subject';
    label.setAttribute('aria-hidden', 'true');
    label.innerHTML =
      '<span class="lm-embed-subject-title">Lingua Medica</span>' +
      '<span class="lm-embed-subject-meta">· 1–2 семестр</span>';
    topRow.insertBefore(label, topRow.firstChild);
  }

  var bottomBarHomeParent = null;
  var bottomBarHomeNext = null;

  function syncBottomBarPlacement() {
    var bar = document.getElementById('floating-learn-bar') || document.querySelector('.lm-bottom-bar');
    if (!bar) return;
    if (!bottomBarHomeParent) {
      bottomBarHomeParent = bar.parentNode;
      bottomBarHomeNext = bar.nextSibling;
    }
    var isPhone = window.matchMedia('(max-width: 767px)').matches;
    if (isPhone) {
      var learnList = document.getElementById('learn-container');
      var quickRow = document.getElementById('quick-row');
      if (learnList && learnList.parentNode) {
        if (bar.parentNode !== learnList.parentNode || bar.nextSibling !== learnList) {
          learnList.parentNode.insertBefore(bar, learnList);
        }
        bar.classList.add('lm-embed-inline-bar');
      } else if (quickRow && quickRow.parentNode) {
        if (bar.parentNode !== quickRow.parentNode || bar.previousSibling !== quickRow) {
          quickRow.parentNode.insertBefore(bar, quickRow.nextSibling);
        }
        bar.classList.add('lm-embed-inline-bar');
      }
    } else {
      bar.classList.remove('lm-embed-inline-bar');
      if (bottomBarHomeParent && bar.parentNode !== bottomBarHomeParent) {
        if (bottomBarHomeNext && bottomBarHomeNext.parentNode === bottomBarHomeParent) {
          bottomBarHomeParent.insertBefore(bar, bottomBarHomeNext);
        } else {
          bottomBarHomeParent.appendChild(bar);
        }
      }
    }
  }

  function readParentTheme() {
    try {
      var t = window.localStorage.getItem('ffm-theme');
      if (t === 'dark' || t === 'light') return t;
    } catch {
      // Ignore storage access errors in restricted frames.
    }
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
      document.documentElement.dataset.theme = theme;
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
    } catch {
      // Ignore postMessage failure in restricted frames.
    }
  }

  window.addEventListener('message', function (event) {
    if (window.parent === window || event.source !== window.parent ||
        event.origin !== window.location.origin) return;
    var data = event.data;
    if (!data || typeof data !== 'object') return;
    if (data.type === 'clincontour:theme') {
      applyThemeFromParent(data.theme);
    } else if (data.type === 'clincontour:navigate' && typeof data.query === 'string') {
      applyDeepLinks(new URLSearchParams(data.query));
    }
  });

  var themeObserver = new MutationObserver(function () {
    notifyParent();
  });
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme']
  });

  function initialize() {
    mountSubjectLabel();
    syncBottomBarPlacement();

    var parentTheme = readParentTheme();
    if (parentTheme) applyThemeFromParent(parentTheme);

    applyDeepLinks(params);
    var nav = document.getElementById('primary-nav');
    if (nav) {
      // setTab also runs from quick search, exercise actions and keyboard shortcuts.
      new MutationObserver(notifyParent).observe(nav, {
        subtree: true, attributes: true, attributeFilter: ['aria-current']
      });
    }
  }

  function applyDeepLinks(params) {
    var targetTab = params.get('tab');
    if (['learn', 'practice', 'exam', 'gaudeamus', 'phonetics'].includes(targetTab)) {
      var tabBtn = document.querySelector('#primary-nav button[data-tab="' + targetTab + '"]');
      if (tabBtn && !tabBtn.classList.contains('is-active')) {
        tabBtn.click();
      }
    }

    var targetSem = params.get('sem');
    if (['all', 'sem1', 'sem2'].includes(targetSem)) {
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
    if (/^[1-9]\d{0,2}$/.test(targetId) && Number(targetId) <= 216) {
      var searchInput = document.getElementById('learn-search');
      if (searchInput) {
        searchInput.value = '#' + targetId;
        searchInput.dispatchEvent(new Event('input', { bubbles: true }));
      }
    }

    notifyParent();
  }

  window.addEventListener('resize', syncBottomBarPlacement);

  document.addEventListener('click', function (event) {
    var el = event.target && event.target.closest ? event.target.closest('button') : null;
    if (!el) return;
    if (el.matches('.lm-head-act, #fc-mark-mastered, #fc-mark-review, #btn-toggle-theme')) {
      setTimeout(notifyParent, 60);
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize);
  } else {
    initialize();
  }
})();
