/* ============ task.js — Task model (same as Java Task class) ============ */
class Task {
  constructor(description) {
    this.id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    this.description = description;
    this.completed = false;
    this.createdAt = Date.now();
  }
  markCompleted()  { this.completed = true; }
  toggle()         { this.completed = !this.completed; }
  getDescription() { return this.description; }
  isCompleted()    { return this.completed; }
}
