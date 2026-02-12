document.body.innerHTML = `
  <h2>Jira Slam Dunk Settings</h2>
  <label><input type="checkbox" id="enabled"/> Enabled</label>
  <br/>
  <label>Status: <input id="triggerStatus"/></label>
  <br/>
  <label>Probability: <input type="number" step="0.1" id="probability"/></label>
  <br/>
  <button id="save">Save</button>
`;

chrome.storage.sync.get(null, (settings) => {
  (document.getElementById("enabled") as HTMLInputElement).checked = settings.enabled;
  (document.getElementById("triggerStatus") as HTMLInputElement).value = settings.triggerStatus;
  (document.getElementById("probability") as HTMLInputElement).value = settings.probability;
});

document.getElementById("save")!.onclick = () => {
  chrome.storage.sync.set({
    enabled: (document.getElementById("enabled") as HTMLInputElement).checked,
    triggerStatus: (document.getElementById("triggerStatus") as HTMLInputElement).value,
    probability: parseFloat((document.getElementById("probability") as HTMLInputElement).value)
  });
};
