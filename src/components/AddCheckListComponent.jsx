import { addItem, getChecklist } from "../Helper/LocalStorage";
import { useState } from "react";

function AddCheckListComponent({ refreshKey, setRefreshKey }) {
  const [task, setTask] = useState("");
  const [error, setError] = useState("");

  const handleAddTask = () => {
    if (!task.trim()) return;

    // ✅ Check for duplicates
    const existing = getChecklist();
    const isDuplicate = existing.some(
      (item) => item.task.toLowerCase() === task.trim().toLowerCase()
    );

    if (isDuplicate) {
      setError("Task already exists!");
      return;
    }

    addItem({ task: task.trim(), isChecked: false });
    setRefreshKey((prev) => prev + 1);
    setTask("");
    setError("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleAddTask();
    else if (e.key === "Escape") setTask("");
  };

  return (
    <div className="flex flex-col items-center gap-1 w-100 md:w-200 lg:w-200 xl:w-200">
      <div className="flex items-center justify-center gap-2 group w-full">
        <input
          type="text"
          className={`lg:w-full h-12 border-2 rounded-full px-5 focus:outline-none ${
            error ? "border-red-400 focus:border-red-600" : "border-teal-400 focus:border-teal-600"
          }`}
          placeholder="Add a new task"
          value={task}
          onChange={(e) => { setTask(e.target.value); setError(""); }}
          onKeyDown={handleKeyPress}
        />
        <button
          className="cursor-pointer outline-none transition duration-300 group-hover:rotate-90 group-focus-within:rotate-90"
          title="Add New"
          onClick={handleAddTask}
        >
          <svg
            className="stroke-teal-500 fill-none transition duration-300 
                   group-hover:fill-teal-800 
                   group-focus-within:fill-teal-800
                   group-active:stroke-teal-200 
                   group-active:fill-teal-600"
            viewBox="0 0 24 24"
            height="55px"
            width="55px"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path strokeWidth="1.5" d="M12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22Z" />
            <path strokeWidth="1.5" d="M8 12H16" />
            <path strokeWidth="1.5" d="M12 16V8" />
          </svg>
        </button>
      </div>
      {/* ✅ Error message */}
      {error && <p className="text-red-400 text-sm">{error}</p>}
    </div>
  );
}

export default AddCheckListComponent;