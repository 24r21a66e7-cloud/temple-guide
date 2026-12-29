pick.innerHTML = TEMPLES.map(t => `<option value="${t.id}">${t.god}</option>`).join("");
pick.value = new URLSearchParams(location.search).get("id") || TEMPLES[0].id;
if (!pick.value) pick.value = TEMPLES[0].id;
beads.innerHTML = "<i></i>".repeat(108);
let count = 0;
const key = () => "rounds-" + pick.value;
function show() {
  num.textContent = count;
  [...beads.children].forEach((b, i) => b.className = i < count ? "on" : "");
  msg.textContent = count === 108 ? "108 pradakshinas complete." : "";
  add.disabled = count === 108;
}
function set(n) {
  count = Math.min(108, Math.max(0, n));
  try { localStorage.setItem(key(), count); } catch {}
  show();
}
function load() {
  try { count = Number(localStorage.getItem(key())) || 0; } catch { count = 0; }
  show();
}
add.onclick = () => set(count + 1);
undo.onclick = () => set(count - 1);
reset.onclick = () => { if (confirm("Clear the count and start from 0?")) set(0); };
pick.onchange = load;
load();
