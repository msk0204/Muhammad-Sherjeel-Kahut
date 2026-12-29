const $ = (id) => document.getElementById(id);
const sets = {
  upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lower: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{};:,.?/|~"
};
const ambiguous = /[O0Il1]/g;
let currentPassword = "";

$("year").textContent = new Date().getFullYear();
$("length").addEventListener("input", () => $("length-value").textContent = $("length").value);

function secureRandomInt(max) {
  const limit = Math.floor(0x100000000 / max) * max;
  const array = new Uint32Array(1);
  let value;
  do { crypto.getRandomValues(array); value = array[0]; } while (value >= limit);
  return value % max;
}
function selectedSets() {
  const active = Object.keys(sets).filter(key => $(key).checked);
  const removeAmbiguous = $("exclude").checked;
  return active.map(key => {
    const chars = removeAmbiguous ? sets[key].replace(ambiguous, "") : sets[key];
    return chars;
  }).filter(chars => chars.length);
}
function shuffle(items) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = secureRandomInt(i + 1);
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}
function scorePassword(password, activeSets) {
  let pool = activeSets.reduce((sum, chars) => sum + chars.length, 0);
  const entropy = password.length * Math.log2(Math.max(pool, 1));
  if (entropy < 40) return ["Weak", 22];
  if (entropy < 65) return ["Fair", 48];
  if (entropy < 90) return ["Strong", 75];
  return ["Excellent", 100];
}
function generate() {
  const activeSets = selectedSets();
  if (!activeSets.length) {
    $("notice").textContent = "Select at least one character type to generate a password.";
    $("notice").classList.add("error");
    return;
  }
  const length = Number($("length").value);
  const all = activeSets.join("");
  const chars = activeSets.map(set => set[secureRandomInt(set.length)]);
  while (chars.length < length) chars.push(all[secureRandomInt(all.length)]);
  currentPassword = shuffle(chars).join("");
  $("password").textContent = currentPassword;
  const [label, strength] = scorePassword(currentPassword, activeSets);
  $("strength-label").textContent = label;
  $("strength-bar").style.width = strength + "%";
  $("notice").textContent = "Generated locally using your browser's cryptographic random number generator.";
  $("notice").classList.remove("error");
}
$("generate").addEventListener("click", generate);
$("copy").addEventListener("click", async () => {
  if (!currentPassword) {
    $("notice").textContent = "Generate a password first.";
    return;
  }
  try {
    await navigator.clipboard.writeText(currentPassword);
    $("notice").textContent = "Password copied to clipboard.";
    $("copy").textContent = "✓";
    setTimeout(() => $("copy").textContent = "▢", 1400);
  } catch {
    $("notice").textContent = "Clipboard access was blocked. Select and copy the password manually.";
  }
});
generate();
