/* ============ suggestions.js — "Suggested for you" feature ============
   Two kinds of suggestions:
   1. FOCUS: picks one of your pending tasks to do next (oldest first)
   2. IDEA:  recommends a new task based on the time of day          */

const IDEAS = {
  morning: [
    "Plan your top 3 goals for today",
    "Drink a glass of water and stretch for 5 minutes",
    "Review your notes from yesterday",
    "Reply to important messages",
    "Go for a 15-minute morning walk",
  ],
  afternoon: [
    "Work 25 minutes on your project (Pomodoro)",
    "Practice one coding problem",
    "Organise your study desk",
    "Read 10 pages of a book",
    "Take a short break away from screens",
  ],
  evening: [
    "Revise what you learned today",
    "Prepare your bag for tomorrow",
    "Call a friend or family member",
    "Write tomorrow's to-do list",
    "Spend 20 minutes on a hobby",
  ],
  night: [
    "Set an alarm and get good sleep",
    "Write down 3 good things about today",
    "Put your phone away 30 minutes before bed",
    "Quickly tidy your room",
  ],
};

function timeOfDay() {
  const h = new Date().getHours();
  if (h >= 5 && h < 12) return "morning";
  if (h >= 12 && h < 17) return "afternoon";
  if (h >= 17 && h < 21) return "evening";
  return "night";
}

function waitingTime(timestamp) {
  const mins = Math.max(0, Math.floor((Date.now() - timestamp) / 60000));
  if (mins < 1) return "just added";
  if (mins < 60) return `waiting for ${mins} min`;
  const hrs = Math.floor(mins / 60);
  return hrs === 1 ? "waiting for 1 hour" : `waiting for ${hrs} hours`;
}

const Suggester = {
  index: 0,

  // Builds the list of suggestions: pending tasks first, then fresh ideas
  build() {
    const pending = [...backend.getPending()].sort((a, b) => a.createdAt - b.createdAt);
    const focus = pending.map((t, i) => ({
      type: "focus",
      id: t.id,
      text: t.description,
      reason: i === 0
        ? `⏳ Oldest pending task (${waitingTime(t.createdAt)}) — do this next!`
        : `✅ Next on your pending list (${waitingTime(t.createdAt)}).`,
    }));

    const period = timeOfDay();
    let ideas = IDEAS[period]
      .filter(text => !backend.exists(text))
      .map(text => ({ type: "idea", text, reason: `🕒 A good thing to do this ${period}.` }));

    // Smart tip: too many pending tasks? Suggest one small focused action.
    if (pending.length >= 4) {
      ideas = [{
        type: "idea",
        text: "Pick just ONE pending task and finish it in the next 25 minutes",
        reason: `📌 You have ${pending.length} pending tasks — small steps beat doing everything at once.`,
      }, ...ideas];
    }

    // Show max 2 focus tasks, mixed with ideas
    return [...focus.slice(0, 2), ...ideas];
  },

  current() {
    const list = this.build();
    if (list.length === 0) return null;
    return list[this.index % list.length];
  },

  next() { this.index++; return this.current(); },
};
