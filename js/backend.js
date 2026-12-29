/* ============ backend.js — Data layer ============
   Java:  ArrayList<Task> tasks = new ArrayList<>();
   Web:   array of Task objects saved in localStorage  */
class TodoBackend {
  constructor() {
    this.key = "todo_basic_v1";
    this.tasks = this.load();
  }

  load() {
    const saved = localStorage.getItem(this.key);
    if (!saved) return this.sample();
    try {
      return JSON.parse(saved).map(t => Object.assign(new Task(t.description), t));
    } catch { return []; }
  }

  sample() {
    const list = ["Finish project report", "Prepare presentation slides", "Revise Java OOP concepts"]
      .map(d => new Task(d));
    list[2].markCompleted();
    return list;
  }

  save() { localStorage.setItem(this.key, JSON.stringify(this.tasks)); }

  // Case 1 — Add Task
  add(description) { const t = new Task(description); this.tasks.push(t); this.save(); return t; }

  // Case 2 — View Tasks
  getAll()     { return this.tasks; }
  getPending() { return this.tasks.filter(t => !t.isCompleted()); }

  // Case 3 — Mark as Completed
  toggle(id) { const t = this.find(id); if (t) { t.toggle(); this.save(); } return t; }

  // Case 4 — Delete Task
  remove(id) { this.tasks = this.tasks.filter(t => t.id !== id); this.save(); }

  find(id) { return this.tasks.find(t => t.id === id); }
  exists(description) {
    return this.tasks.some(t => t.description.toLowerCase() === description.toLowerCase());
  }
  clearCompleted() { this.tasks = this.getPending(); this.save(); }

  // "Clear all data" button (bottom of sidebar) — deletes EVERY task.
  // Saves [] (not removeItem) so the sample tasks are not re-seeded on reload.
  clearAll() { this.tasks = []; this.save(); }
}

const backend = new TodoBackend();
