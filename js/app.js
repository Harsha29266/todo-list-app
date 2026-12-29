/* ============ app.js — Connects the UI with the backend ============ */
const $ = id => document.getElementById(id);
let filter = "all";

/* ---------- Helpers ---------- */
function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove("show"), 2200);
}
function escapeHtml(s) {
  return s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

/* ---------- Filter (keeps sidebar nav + tabs in sync) ---------- */
function setFilter(f) {
  filter = f;
  document.querySelectorAll(".tab").forEach(tab =>
    tab.classList.toggle("active", tab.dataset.filter === f));
  document.querySelectorAll("[data-nav-filter]").forEach(item =>
    item.classList.toggle("active", item.dataset.navFilter === f));
  refresh();
}

/* ---------- Render list + stats (Java case 2: View Tasks) ---------- */
function render() {
  const all = backend.getAll();
  const done = all.filter(t => t.isCompleted()).length;
  const pending = all.length - done;
  const percent = all.length ? Math.round((done / all.length) * 100) : 0;
  const pendingPercent = all.length ? Math.round((pending / all.length) * 100) : 0;

  $("statTotal").textContent = all.length;
  $("statPending").textContent = pending;
  $("statDone").textContent = done;
  $("percent").textContent = percent + "%";
  $("progressSub").textContent = `${done} task${done === 1 ? "" : "s"} completed`;

  // Progress-by-status bars (left panel, like "Earnings by ride type")
  $("barDone").style.width = percent + "%";
  $("barPending").style.width = pendingPercent + "%";
  $("progDoneCount").textContent = percent + "%";
  $("progPendingCount").textContent = pendingPercent + "%";
  $("progDoneText").textContent = `${done} task${done === 1 ? "" : "s"} completed`;
  $("progPendingText").textContent = `${pending} task${pending === 1 ? "" : "s"} pending`;

  const shown = all.filter(t =>
    filter === "all" ? true : filter === "completed" ? t.isCompleted() : !t.isCompleted()
  );

  $("taskList").innerHTML = shown.length
    ? shown.map(t => `
      <li class="task ${t.isCompleted() ? "completed" : ""}" data-id="${t.id}">
        <button class="check" data-action="toggle" title="Mark as completed">${t.isCompleted() ? "✓" : ""}</button>
        <span class="task-text">${escapeHtml(t.getDescription())}</span>
        <span class="status">${t.isCompleted() ? "Completed" : "Pending"}</span>
        <button class="delete" data-action="delete" title="Delete">✕</button>
      </li>`).join("")
    : `<li class="empty">
         <div class="empty-icon">${all.length ? "🔍" : "📋"}</div>
         <b>${all.length ? "No tasks here" : "No tasks yet"}</b>
         ${all.length ? "Try a different filter." : "Add your first task using the box above — it will show up here."}
       </li>`;

  $("countText").textContent = `${pending} task${pending === 1 ? "" : "s"} left`;
}

/* ---------- Suggestion card ---------- */
function renderSuggestion(animate = false) {
  const s = Suggester.current();
  const box = $("suggestBox");

  if (!s) {
    $("suggestTag").textContent = "All done";
    $("suggestText").textContent = "You're all caught up! 🎉";
    $("suggestReason").textContent = "Nothing to suggest right now.";
    $("suggestAction").style.display = "none";
    return;
  }

  $("suggestAction").style.display = "";
  $("suggestTag").textContent = s.type === "focus" ? "Do it next" : "New idea";
  $("suggestText").textContent = s.text;
  $("suggestReason").textContent = s.reason;
  $("suggestAction").textContent = s.type === "focus" ? "✓ Mark as done" : "➕ Add to my list";

  if (animate) { box.classList.remove("fade"); void box.offsetWidth; box.classList.add("fade"); }

  document.querySelectorAll(".task").forEach(el =>
    el.classList.toggle("highlight", s.type === "focus" && el.dataset.id === s.id));
}

function refresh() { render(); renderSuggestion(); }

/* ---------- Events ---------- */
// Case 1 — Add Task
$("addForm").addEventListener("submit", e => {
  e.preventDefault();
  const input = $("taskInput");
  const text = input.value.trim();
  if (!text) {
    input.classList.remove("shake"); void input.offsetWidth; input.classList.add("shake");
    return toast("Please enter a task");
  }
  backend.add(text);
  input.value = "";
  if (filter !== "all") setFilter("all"); else refresh();
  toast("Task added successfully!");
});

// Top-right "+ Add Task" button (like "+ Book a ride" in the screenshot)
$("addTopBtn").addEventListener("click", () => {
  const input = $("taskInput");
  input.scrollIntoView({ behavior: "smooth", block: "center" });
  setTimeout(() => input.focus(), 300);
});

// Case 3 & 4 — Complete / Delete
$("taskList").addEventListener("click", e => {
  const btn = e.target.closest("[data-action]");
  if (!btn) return;
  const id = btn.closest(".task").dataset.id;

  if (btn.dataset.action === "toggle") {
    const t = backend.toggle(id);
    toast(t.isCompleted() ? "Task marked as completed!" : "Task moved back to pending");
  } else {
    backend.remove(id);
    toast("Task deleted successfully!");
  }
  refresh();
});

// Filters — tabs inside the task panel
document.querySelectorAll(".tab").forEach(tab =>
  tab.addEventListener("click", () => setFilter(tab.dataset.filter)));

// Filters — sidebar menu (Dashboard / Pending / Completed)
document.querySelectorAll("[data-nav-filter]").forEach(item =>
  item.addEventListener("click", () => setFilter(item.dataset.navFilter)));

// Sidebar "Suggestions" — scroll to the suggestion card
document.querySelector("[data-nav='suggest']").addEventListener("click", e => {
  document.querySelectorAll(".nav-item").forEach(i => i.classList.remove("active"));
  e.currentTarget.classList.add("active");
  $("suggestBox").scrollIntoView({ behavior: "smooth", block: "center" });
  renderSuggestion(true);
  setTimeout(() => { // restore filter-based active state after showing suggestion
    document.querySelectorAll("[data-nav-filter]").forEach(i =>
      i.classList.toggle("active", i.dataset.navFilter === filter));
    e.currentTarget.classList.remove("active");
  }, 1600);
});

// "View all →" in the tasks panel head
$("viewAllBtn").addEventListener("click", () => setFilter("all"));

$("clearDone").addEventListener("click", () => {
  backend.clearCompleted();
  refresh();
  toast("Completed tasks cleared");
});

// ⭐ "Clear all data" — bottom of the sidebar (like the screenshot)
$("clearAllBtn").addEventListener("click", () => {
  if (backend.getAll().length === 0) return toast("No data to clear — list is already empty");
  if (!confirm("Clear ALL data?\nAll tasks will be deleted. This cannot be undone.")) return;
  backend.clearAll();
  Suggester.index = 0;
  setFilter("all");
  toast("All data cleared");
});

// Suggestion buttons
$("suggestAction").addEventListener("click", () => {
  const s = Suggester.current();
  if (!s) return;
  if (s.type === "focus") {
    const task = backend.find(s.id);
    if (task) { task.markCompleted(); backend.save(); }
    toast("Great job! Task completed 🎉");
  } else {
    backend.add(s.text);
    toast("Suggested task added!");
  }
  Suggester.index = 0;
  refresh();
  renderSuggestion(true);
});

$("suggestNext").addEventListener("click", () => {
  Suggester.next();
  renderSuggestion(true);
});

/* ---------- Sidebar Minimize / Maximize ---------- */
const sidebarToggleBtn = $("sidebarToggle");
function applySidebar(collapsed, save = true) {
  document.querySelector(".shell").classList.toggle("sidebar-collapsed", collapsed);
  sidebarToggleBtn.textContent = collapsed ? "»" : "«";
  sidebarToggleBtn.title = collapsed ? "Maximize sidebar" : "Minimize sidebar";
  if (save) localStorage.setItem("todo_sidebar_collapsed", collapsed ? "1" : "0");
}
sidebarToggleBtn.addEventListener("click", () => {
  const nowCollapsed = !document.querySelector(".shell").classList.contains("sidebar-collapsed");
  applySidebar(nowCollapsed);
  toast(nowCollapsed ? "Sidebar minimized — click » to expand" : "Sidebar maximized");
});

/* ---------- Init ---------- */
$("today").textContent = new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
applySidebar(localStorage.getItem("todo_sidebar_collapsed") === "1", false);
refresh();
