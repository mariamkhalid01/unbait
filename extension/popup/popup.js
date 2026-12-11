const defaults = { enabled: true, disableShorts: false };
const changedKeys = new Set();
const saved = { ...defaults };
const toggles = Object.fromEntries(Object.keys(defaults).map(key => [key, document.getElementById(key)]));
const status = document.querySelector('#status');
document.querySelector('#version').textContent = chrome.runtime.getManifest().version;

function render(key, value) {
  saved[key] = value;
  toggles[key].checked = value;
}

function showError(message) {
  status.textContent = message;
  status.hidden = false;
}

chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== 'local') return;
  for (const key of Object.keys(toggles)) {
    if (!changes[key]) continue;
    changedKeys.add(key);
    render(key, changes[key].newValue ?? defaults[key]);
  }
});

chrome.storage.local.get(defaults).then(preferences => {
  for (const [key, toggle] of Object.entries(toggles)) {
    if (!changedKeys.has(key)) render(key, preferences[key]);
    toggle.disabled = false;
  }
}).catch(() => showError('Could not read your preferences. Reopen the popup to retry.'));

for (const [key, toggle] of Object.entries(toggles)) {
  toggle.addEventListener('change', async () => {
    status.hidden = true;
    toggle.disabled = true;
    const checked = toggle.checked;
    try {
      await chrome.storage.local.set({ [key]: checked });
    } catch {
      render(key, saved[key]);
      showError('Could not save your preference. Try again.');
    } finally {
      toggle.disabled = false;
    }
  });
}
