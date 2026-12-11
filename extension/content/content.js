(() => {
  const preferences = { enabled: true, disableShorts: false };
  const changedKeys = new Set();

  const shortsPath = /^\/shorts(?:\/|$)/;
  let notice;
  let noticeTimer;

  function showBlockedNotice() {
    if (!notice?.isConnected) {
      notice = document.createElement('div');
      notice.id = 'unbait-shorts-notice';
      notice.role = 'status';
      document.body.append(notice);
    }
    notice.textContent = 'Shorts are blocked by Unbait.';
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => notice.remove(), 4000);
  }

  function blockShortsLink(event) {
    if (!preferences.disableShorts || event.button > 1) return;
    const link = event.composedPath().find(node => node instanceof HTMLAnchorElement && node.hasAttribute('href'));
    if (!link || link.origin !== location.origin || !shortsPath.test(link.pathname)) return;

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
      root.toggleAttribute('data-unbait-disabled', !preferences.enabled);
      root.toggleAttribute('data-unbait-disable-shorts', preferences.disableShorts);
    }
    if (!preferences.disableShorts) notice?.remove();
    leaveShorts();
  }

  window.addEventListener('click', blockShortsLink, true);
  window.addEventListener('auxclick', blockShortsLink, true);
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
