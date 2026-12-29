# 📝 To-Do List App — Basic Website for Project Presentation

A **simple, presentation-friendly** website version of the Java console To-Do List.
Only the most important features are kept — so your 2-minute demo stays clear and confusion-free.

> 🖥️ **Designed for computer / projector screen** — desktop layout in the reference
> dashboard structure: dark sidebar on the left, stat cards on top, suggestion +
> progress panel on the left and tasks panel on the right. Large readable text, not a phone layout.
> The **"Clear all data"** button is pinned at the **bottom of the sidebar** (like the screenshot).

## 📁 Structure
```
todo-list-app/
├── index.html          ← Page structure
├── css/style.css       ← Design
├── js/
│   ├── task.js         ← Task model (same as Java Task class)
│   ├── backend.js      ← Data storage (Java ArrayList → localStorage)
│   ├── suggestions.js  ← 💡 "Suggested for you" feature
│   └── app.js          ← Connects UI with backend
└── java/
    ├── Task.java
    └── ToDoListApp.java   ← Original console app
```

## ✨ Features INCLUDED (only the important ones — for presentation)

| # | Feature | Java menu option | Why keep it for viva/demo |
|---|---------|------------------|---------------------------|
| 1 | **Add Task** | 1 | Core feature — must show |
| 2 | **View Tasks** (Pending / Completed badge) | 2 | Shows your `isCompleted()` logic |
| 3 | **Mark as Completed** (round checkbox) | 3 | Shows `markCompleted()` |
| 4 | **Delete Task** (✕ button) | 4 | Shows `tasks.remove()` |
| 5 | **💡 Smart Suggestion** | New | **Your special feature** — makes presentation stand out |
| + | Progress % + Total/Pending/Done counters | — | Looks impressive, 1 line to explain |
| + | Filter: All / Pending / Completed | — | Easy to demo in 5 seconds |
| + | Auto-save (localStorage) | — | Refresh page → data stays. Good talking point |
| + | Clear completed | — | Small bonus button in the tasks panel |
| + | **Clear all data** (bottom of sidebar) | — | Deletes every task with confirmation — like the screenshot |
| + | **Minimize / Maximize sidebar** (round « » button on sidebar edge) | — | Collapses sidebar to icons-only; main area expands. Choice is remembered on refresh |

> ✅ That's it. **No login, no database, no extra pages** — simple = confident presentation.

## 💡 How the Suggestion Feature Works

The purple card at the top — **"💡 Suggested for you"** — tells the user what to do next:

1. **🎯 Do it next (Focus):** Picks your *oldest pending task* (and says how long it's been waiting).
   → Click **"✓ Mark as done"** to complete it directly from the card. The task gets highlighted in the list.
2. **🕒 New idea (Time-based):** Suggests a useful task based on the time of day:
   - 🌅 Morning (5–12): plan goals, walk, review notes…
   - ☀️ Afternoon (12–17): Pomodoro work, practice coding, read…
   - 🌇 Evening (17–21): revise today, prepare for tomorrow…
   - 🌙 Night (21–5): write 3 good things, set alarm, good sleep…
   → Click **"➕ Add to my list"** to add it in one click.
3. **🔄 Another:** Cycles to the next suggestion.
4. **📌 Smart tip:** If you have 4+ pending tasks, it suggests: *"Pick just ONE pending task and finish it in the next 25 minutes."*

**Answer to give in viva:** *"The suggestion feature works on two rules — first, complete the oldest pending task; second, recommend a task based on the current time. This helps the user decide what to do next without thinking."*

## 🚀 Features You CAN Add Later (mention as "Future Scope" — don't code now)

These are perfect to *talk about* in presentation/viva without complicating the basic site:

| Future feature | How you'd add it |
|---|---|
| 🔔 Due date & reminders | Add a date field in Task class + browser notification |
| 🔴 Priority (High/Medium/Low) | Add `priority` field, sort suggestions by priority first |
| 🔍 Search tasks | Filter list by typed text |
| ✏️ Edit task | Click task text to edit inline |
| 🌙 Dark mode | One CSS variable toggle |
| 👤 Login / Signup | Multiple users, each with own list |
| 💾 Real backend + database | Spring Boot + MySQL (replace `localStorage` in `backend.js`) |
| 📱 Mobile app version | Same backend, Flutter/React Native frontend |

> 💬 Say this line at the end: *"This is the basic version. In future scope, we can add due-date reminders, priority-based suggestions, and a Spring Boot + MySQL backend."*

## 🎤 2-Minute Presentation Demo Flow

1. **(10s)** "This is my To-Do List project — first made in Java console, now as a website."
2. **(20s)** Add a task → *"Case 1 in Java: `tasks.add(new Task(desc))`"*
3. **(20s)** Click the circle → *"Case 3: `markCompleted()` — status changes to Completed, progress % goes up."*
4. **(20s)** Click **Pending** filter → *"Only incomplete tasks are shown."*
5. **(30s)** ⭐ Point to the purple card → *"My new feature: it suggests what to do next — my oldest pending task. I'll click Mark as done… and click Another to see a new idea for this time of day."*
6. **(10s)** Refresh the page → *"Data is saved in localStorage, so tasks don't disappear."*
7. **(10s)** Close with Future Scope line above.

## ▶️ Run
Web: open `index.html` with VS Code Live Server, or run `python3 -m http.server` in this folder.
Java: `cd java && javac *.java && java ToDoListApp`
