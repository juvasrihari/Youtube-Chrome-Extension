(() => {
  const DEFAULTS = {
    hideShorts: true,
    hideRecommendations: true,
    hideComments: false,
    hideHomeFeed: false,
    hideExplore: false,
    hideEndscreen: true,
    hidePromotions: true
  };

  const STYLE_ID = "dfy-dynamic-styles";
  let lastUrl = location.href;

  function buildCss(s) {
    const rules = [];
    if (s.hideShorts) {
      rules.push(`
        ytd-reel-shelf-renderer,
        ytd-reel-item-renderer,
        ytd-rich-section-renderer:has(ytd-reel-shelf-renderer),
        a[href^="/shorts"],
        ytd-guide-entry-renderer a[title="Shorts"] {
          display: none !important;
        }`);
    }
    if (s.hideRecommendations) {
      rules.push(`
        #related,
        ytd-watch-next-secondary-results-renderer,
        #secondary.ytd-watch-flexy,
        ytd-compact-video-renderer,
        ytd-compact-radio-renderer {
          display: none !important;
        }
        ytd-watch-flexy[is-two-columns_] #primary {
          max-width: 100% !important;
        }`);
    }
    if (s.hideComments) {
      rules.push(`#comments, ytd-comments { display: none !important; }`);
    }
    if (s.hideHomeFeed) {
      rules.push(`
        ytd-browse[page-subtype="home"] #contents,
        ytd-browse[page-subtype="home"] ytd-rich-grid-renderer {
          display: none !important;
        }`);
    }
    if (s.hideExplore) {
      rules.push(`
        ytd-guide-entry-renderer a[href^="/feed/trending"],
        ytd-guide-entry-renderer a[href^="/gaming"],
        ytd-guide-entry-renderer a[href^="/music"],
        ytd-guide-entry-renderer a[href^="/shorts"] {
          display: none !important;
        }`);
    }
    if (s.hideEndscreen) {
      rules.push(`
        .ytp-endscreen-content,
        .ytp-ce-element,
        .ytp-cards-button {
          display: none !important;
        }`);
    }
    if (s.hidePromotions) {
      rules.push(`
        ytd-merch-shelf-renderer,
        ytd-promoted-sparkles-web-renderer,
        ytd-in-feed-ad-layout-renderer,
        ytd-display-ad-renderer,
        ytd-promoted-video-renderer,
        ytd-action-companion-ad-renderer {
          display: none !important;
        }`);
    }
    return rules.join("\\n");
  }

  function applySettings(settings) {
    const old = document.getElementById(STYLE_ID);
    if (old) old.remove();
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = buildCss({ ...DEFAULTS, ...settings });
    (document.head || document.documentElement).appendChild(style);
  }

  chrome.storage.sync.get(DEFAULTS, applySettings);
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "sync") return;
    chrome.storage.sync.get(DEFAULTS, applySettings);
  });

  // YouTube is a single-page app; re-apply after in-site navigation.
  const observer = new MutationObserver(() => {
    if (location.href !== lastUrl) {
      lastUrl = location.href;
      chrome.storage.sync.get(DEFAULTS, applySettings);
    }
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
})();