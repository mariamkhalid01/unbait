const defaults = { enabled: true, thumbnailOnly: false, disableShorts: false };
const saved = { ...defaults };
const changedKeys = new Set();
const displayMode = document.querySelector('#displayMode');
const disableShorts = document.querySelector('#disableShorts');
const status = document.querySelector('#status');
document.querySelector('#version').textContent = chrome.runtime.getManifest().version;

function render() {
  displayMode.value = saved.thumbnailOnly ? 'thumbnails' : saved.enabled ? 'text' : 'original';
  disableShorts.checked = saved.disableShorts;
}

function showError(message) {
  status.textContent = message;
  status.hidden = false;
}

chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== 'local') return;
  for (const key of Object.keys(defaults)) {
    if (!changes[key]) continue;
    changedKeys.add(key);
    saved[key] = changes[key].newValue ?? defaults[key];
  }
  render();
});

chrome.storage.local.get(defaults).then(preferences => {
  for (const key of Object.keys(defaults)) {
    if (!changedKeys.has(key)) saved[key] = preferences[key];
  }
  render();
  displayMode.disabled = false;
  disableShorts.disabled = false;
}).catch(() => showError('Could not read your preferences. Reopen the popup to retry.'));

async function save(control, preferences) {
  status.hidden = true;
  control.disabled = true;
  try {
    await chrome.storage.local.set(preferences);
  } catch {
    render();
    showError('Could not save your preference. Try again.');
  } finally {
    control.disabled = false;
  }
}

displayMode.addEventListener('change', () => save(displayMode, {
  enabled: displayMode.value === 'text',
  thumbnailOnly: displayMode.value === 'thumbnails',
}));
disableShorts.addEventListener('change', () => save(disableShorts, { disableShorts: disableShorts.checked }));
