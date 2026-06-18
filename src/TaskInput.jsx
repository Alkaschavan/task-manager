import { useState } from "react";

function TaskInput({ addTask }) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  function submitButton() {
    if (title.trim() === "") return;
    addTask(title, date, time);
    setTitle("");
    setDate("");
    setTime("");
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg mb-6">
      <input
        type="text"
        placeholder="Task title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full border border-gray-200 rounded-xl px-4 py-3 mb-3 focus:outline-none focus:border-violet-400"
      />
      <div className="flex gap-3 mb-3">
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="flex-1 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-violet-400"
        />
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="flex-1 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-violet-400"
        />
      </div>
      <button
        onClick={submitButton}
        className="w-full bg-violet-600 text-white py-3 rounded-xl hover:bg-violet-700 transition-colors duration-300 font-bold tracking-widest"
      >
        + ADD TASK
      </button>
    </div>
  );
}

export default TaskInput;