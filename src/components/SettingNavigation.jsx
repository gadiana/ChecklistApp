import { MdOutlineEdit, MdClose } from "react-icons/md";

function SettingNavigation({ isEditing, setIsEditing, onRemove, onSelectAll, onUnselectAll, allSelected }) {
  return (
    <div className="border-b border-gray-800">
      <div className="flex items-center justify-between px-4 py-3">
        <span className="text-sm font-semibold text-teal-400 tracking-widest uppercase">
          Checklist
        </span>
        <div className="flex items-center gap-3">
          {isEditing && (
            <>
              <button
                onClick={allSelected ? onUnselectAll : onSelectAll}
                className="text-xs text-gray-400 hover:text-teal-400 transition-colors"
              >
                {allSelected ? "Deselect all" : "Select all"}
              </button>
              <button
                onClick={onRemove}
                className="text-xs text-red-400 hover:text-red-300 transition-colors"
              >
                Remove
              </button>
            </>
          )}
          <button
            onClick={() => setIsEditing(!isEditing)}
            className={`p-1 rounded-md transition-colors ${
              isEditing
                ? "text-teal-400 bg-teal-400/10"
                : "text-gray-500 hover:text-teal-400 hover:bg-gray-800"
            }`}
          >
            {isEditing ? <MdClose size={18} /> : <MdOutlineEdit size={18} />}
          </button>
        </div>
      </div>
    </div>
  );
}

export default SettingNavigation;