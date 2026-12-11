const toggle = document.querySelector('#enabled');
const status = document.querySelector('#status');
document.querySelector('#version').textContent = chrome.runtime.getManifest().version;

let saved = true;
let receivedChange = false;

function render(enabled) {
  saved = enabled;
  toggle.checked = enabled;
}

function showError(message) {
  status.textContent = message;
  status.hidden = false;
}

chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== 'local' || !changes.enabled) return;
  receivedChange = true;
  render(changes.enabled.newValue !== false);
});

chrome.storage.local.get({ enabled: true }).then(preferences => {
  if (!receivedChange) render(preferences.enabled !== false);
  toggle.disabled = false;
}).catch(() => showError('Could not read your preference. Reopen the popup to retry.'));

toggle.addEventListener('change', async () => {
  status.hidden = true;
  toggle.disabled = true;
  try {
    await chrome.storage.local.set({ enabled: toggle.checked });
  } catch {
    render(saved);
    showError('Could not save your preference. Try again.');
  } finally {
    toggle.disabled = false;
  }
});
