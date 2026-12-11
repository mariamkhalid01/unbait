(() => {
  const preferences = { enabled: true, thumbnailOnly: false, disableShorts: false };
  const changedKeys = new Set();

  const shortsPath = /^\/shorts(?:\/|$)/;
  const shortsGuideControl = [
    'ytd-guide-entry-renderer[title="Shorts" i]',
    'ytd-mini-guide-entry-renderer[title="Shorts" i]',
    ':is(ytd-guide-entry-renderer, ytd-mini-guide-entry-renderer) :is([aria-label="Shorts" i], [title="Shorts" i])',
  ].join(', ');
  let notice;
  let noticeTimer;

  function showBlockedNotice() {
    if (!notice?.isConnected) {
      notice = document.createElement('div');
      notice.id = 'unbait-shorts-notice';
      notice.role = 'status';
      (document.body ?? document.documentElement)?.append(notice);
    }
    notice.textContent = 'Shorts are blocked by Unbait.';
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => notice.remove(), 4000);
  }

  function isShortsUrl(url) {
    return url.origin === location.origin && shortsPath.test(url.pathname);
  }

  function blockShortsControl(event) {
    if (!preferences.disableShorts || event.button > 1) return;
    const path = event.composedPath();
    const link = path.find(node => node instanceof HTMLAnchorElement && node.hasAttribute('href'));
    const guideControl = path.some(node => node instanceof Element && node.matches(shortsGuideControl));
    if (!guideControl && (!link || !isShortsUrl(link))) return;

    event.preventDefault();
    event.stopImmediatePropagation();
    showBlockedNotice();
  }

  function leaveShorts() {
    if (preferences.disableShorts && shortsPath.test(location.pathname)) {
      location.replace('/');
    }
  }

  // At document_start the root usually exists. Observe only until it arrives.
  const rootObserver = new MutationObserver(applyPreferences);

  function applyPreferences() {
    const root = document.documentElement;
    if (root) {
      rootObserver.disconnect();
      root.toggleAttribute('data-unbait-disabled', !preferences.enabled || preferences.thumbnailOnly);
      root.toggleAttribute('data-unbait-thumbnails', preferences.thumbnailOnly);
      root.toggleAttribute('data-unbait-disable-shorts', preferences.disableShorts);
    }
    if (!preferences.disableShorts) notice?.remove();
    leaveShorts();
  }

  window.addEventListener('click', blockShortsControl, true);
  window.addEventListener('auxclick', blockShortsControl, true);

  // YouTube can navigate programmatically even when the control has no link.
  window.navigation?.addEventListener('navigate', event => {
    if (!preferences.disableShorts || !event.cancelable || !isShortsUrl(new URL(event.destination.url))) return;
    event.preventDefault();
    showBlockedNotice();
  });

  // History traversals and direct loads can bypass a cancellable navigation event.
  window.addEventListener('yt-navigate-finish', leaveShorts);
  window.addEventListener('popstate', leaveShorts);

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'local') return;
    for (const key of Object.keys(preferences)) {
      if (!changes[key]) continue;
      changedKeys.add(key);
      preferences[key] = key === 'enabled' ? changes[key].newValue !== false : changes[key].newValue === true;
    }
    applyPreferences();
  });

  if (!document.documentElement) rootObserver.observe(document, { childList: true });

  chrome.storage.local.get(preferences).then(saved => {
    for (const key of Object.keys(preferences)) {
      if (!changedKeys.has(key)) preferences[key] = saved[key];
    }
    applyPreferences();
  }).catch(error => console.warn('Unbait could not read its preferences.', error));
})();
