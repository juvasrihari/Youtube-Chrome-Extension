const DEFAULTS = {
  hideShorts: true,
  hideRecommendations: true,
  hideComments: false,
  hideHomeFeed: false,
  hideExplore: false,
  hideEndscreen: true,
  hidePromotions: true
};

const controls = [...document.querySelectorAll("[data-setting]")];
const focusToggle = document.getElementById("focusMode");
const status = document.getElementById("status");

function isFocus(settings) {
  return Object.keys(DEFAULTS).every(key => settings[key] === true);
}

function updateFocusState() {
  const values = Object.fromEntries(controls.map(el => [el.dataset.setting, el.checked]));
  focusToggle.checked = isFocus(values);
}

function saveSettings() {
  const settings = Object.fromEntries(controls.map(el => [el.dataset.setting, el.checked]));
  chrome.storage.sync.set(settings, () => {
    status.textContent = "Saved. Refresh YouTube if a page element remains.";
    updateFocusState();
  });
}

chrome.storage.sync.get(DEFAULTS, stored => {
  controls.forEach(el => { el.checked = stored[el.dataset.setting] ?? DEFAULTS[el.dataset.setting]; });
  updateFocusState();
});

controls.forEach(el => el.addEventListener("change", saveSettings));

focusToggle.addEventListener("change", () => {
  controls.forEach(el => { el.checked = focusToggle.checked; });
  saveSettings();
});

document.getElementById("reset").addEventListener("click", () => {
  chrome.storage.sync.set(DEFAULTS, () => {
    controls.forEach(el => { el.checked = DEFAULTS[el.dataset.setting]; });
    updateFocusState();
    status.textContent = "Defaults restored.";
  });
});