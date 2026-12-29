const $ = (id) => document.getElementById(id);
let scanning = false;
let quarantined = 0;
let threats = 3;
const toast = (message) => {
  const el = $("toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
};
function addActivity(title, detail, symbol = "✓", type = "safe") {
  const list = $("activityList");
  const item = document.createElement("div");
  item.className = "activity-item";
  const now = new Date().toLocaleTimeString("en-GB", {hour12:false});
  item.innerHTML = `<span class="activity-symbol ${type}">${symbol}</span><div><b></b><small></small></div><time></time>`;
  item.querySelector("b").textContent = title;
  item.querySelector("small").textContent = detail;
  item.querySelector("time").textContent = now;
  list.prepend(item);
}
function runScan() {
  if (scanning) return;
  scanning = true;
  const button = $("fullScan");
  const quick = $("quickScan");
  button.disabled = true; quick.disabled = true;
  $("scanState").textContent = "SCANNING";
  $("scanMessage").textContent = "Analyzing simulated file signatures...";
  $("progressBar").style.width = "0%";
  $("scanPercent").textContent = "0%";
  $("scanFiles").textContent = "0 / 1,284";
  addActivity("Full scan initiated", "Browser-based simulation started", "↻", "info");
  let progress = 0;
  const timer = setInterval(() => {
    progress = Math.min(100, progress + Math.floor(Math.random() * 8) + 4);
    $("scanPercent").textContent = progress + "%";
    $("progressBar").style.width = progress + "%";
    $("scanFiles").textContent = `${Math.round(1284 * progress / 100).toLocaleString()} / 1,284`;
    if (progress >= 100) {
      clearInterval(timer);
      scanning = false;
      button.disabled = false; quick.disabled = false;
      $("scanState").textContent = "COMPLETE";
      $("scanMessage").textContent = "Scan complete. Review the sample detections below.";
      $("lastScan").textContent = "Just now";
      $("filesScanned").textContent = "1,284";
      addActivity("Simulated scan completed", "3 sample detections require review", "!", "warn");
      toast("Demo scan complete — 3 sample items flagged.");
    }
  }, 130);
}
$("fullScan").addEventListener("click", runScan);
$("quickScan").addEventListener("click", runScan);
$("threatTable").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action='quarantine']");
  if (!button) return;
  const row = button.closest("tr");
  const filename = row.querySelector(".file-name").textContent;
  row.querySelector("td:nth-child(4)").innerHTML = '<span class="status-tag">Quarantined</span>';
  button.remove();
  quarantined++;
  $("quarantineNavCount").textContent = quarantined;
  $("quarantineCount").textContent = `${quarantined} QUARANTINED`;
  addActivity("Sample item quarantined", filename + " · demo action only", "✓", "safe");
  toast(filename + " moved to demo quarantine.");
});
$("clearActivity").addEventListener("click", () => {
  $("activityList").replaceChildren();
  addActivity("Activity log cleared", "The demo log is now empty", "✓", "safe");
  toast("Activity log cleared.");
});
document.querySelectorAll(".nav-item").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));
    link.classList.add("active");
  });
});
