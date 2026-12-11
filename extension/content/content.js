(() => {
  const key = 'enabled';
  const disabledAttribute = 'data-unbait-disabled';
  let enabled = true;
  let receivedChange = false;

  // At document_start the root usually exists. Observe only until it arrives.
  const rootObserver = new MutationObserver(applyPreference);

  function applyPreference() {
    const root = document.documentElement;
    if (!root) return;
    rootObserver.disconnect();
    root.toggleAttribute(disabledAttribute, !enabled);
  }

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'local' || !changes[key]) return;
    receivedChange = true;
    enabled = changes[key].newValue !== false;
    applyPreference();
  });

  if (!document.documentElement) rootObserver.observe(document, { childList: true });

  chrome.storage.local.get({ [key]: true }).then(preferences => {
    if (receivedChange) return;
    enabled = preferences[key] !== false;
    applyPreference();
  }).catch(error => console.warn('Unbait could not read its preference.', error));
})();
