function TaskItem({ task, deleteTask, toggleComplete }) {
  return (
    <div className={`bg-white rounded-2xl p-4 shadow mb-3 flex items-center gap-4 ${task.completed ? "opacity-60" : ""}`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleComplete(task.id)}
        className="w-5 h-5 accent-violet-600 cursor-pointer"
      />
      <div className="flex-1">
        <p className={`font-semibold text-gray-800 ${task.completed ? "line-through text-gray-400" : ""}`}>
          {task.title}
        </p>
        <p className="text-sm text-gray-400 mt-1">
          📅 {task.date} &nbsp; ⏰ {task.time}
        </p>
      </div>
      <button
        onClick={() => deleteTask(task.id)}
        className="text-red-400 hover:text-red-600 font-bold text-lg"
      >
        🗑️
      </button>
    </div>
  );
}

export default TaskItem;