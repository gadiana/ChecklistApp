import { addItem, getChecklist } from "../Helper/LocalStorage";
import { useState } from "react";

function AddCheckListComponent({ refreshKey, setRefreshKey }) {
  const [task, setTask] = useState("");
  const [error, setError] = useState("");

  const handleAddTask = () => {
    if (!task.trim()) return;
    const existing = getChecklist();
    const isDuplicate = existing.some(
      (item) => item.task.toLowerCase() === task.trim().toLowerCase()
    );
    if (isDuplicate) { setError("Task already exists!"); return; }
    addItem({ task: task.trim(), isChecked: false, isArchived: false });
    setRefreshKey((prev) => prev + 1);
    setTask("");
    setError("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleAddTask();
    else if (e.key === "Escape") setTask("");
  };

  return (
    <div className="w-full max-w-sm sm:max-w-md md:max-w-lg flex flex-col gap-1 mb-4">
      <div className="flex items-center gap-2 group w-full">
        <input
          type="text"
          className={`flex-1 h-11 border rounded-full px-5 text-sm bg-gray-900 text-white placeholder-gray-500 focus:outline-none transition-colors ${
            error
              ? "border-red-400 focus:border-red-500"
              : "border-gray-700 focus:border-teal-500"
          }`}
          placeholder="Add a new task..."
          value={task}
          onChange={(e) => { setTask(e.target.value); setError(""); }}
          onKeyDown={handleKeyPress}
        />
        <button
          className="cursor-pointer outline-none transition duration-300 group-hover:rotate-90 group-focus-within:rotate-90 flex-shrink-0"
          title="Add New"
          onClick={handleAddTask}
        >
          <svg
            className="stroke-teal-500 fill-none transition duration-300
              group-hover:fill-teal-900
              group-focus-within:fill-teal-900"
            viewBox="0 0 24 24"
            height="44px"
            width="44px"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path strokeWidth="1.5" d="M12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22Z" />
            <path strokeWidth="1.5" d="M8 12H16" />
            <path strokeWidth="1.5" d="M12 16V8" />
          </svg>
        </button>
      </div>
      {error && <p className="text-red-400 text-xs px-4">{error}</p>}
    </div>
  );
}

export default AddCheckListComponent;