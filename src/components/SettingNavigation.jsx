import { MdOutlineEdit } from "react-icons/md";

function SettingNavigation({ isEditing, setIsEditing, onRemove, onSelectAll, onUnselectAll, allSelected}) {
  return (
    <>
      <div className="flex items-center justify-end gap-6 h-10 px-10 py-10 relative">
        <div
          className={`flex gap-6 transition-all duration-300 ease-in-out ${
            isEditing
              ? "opacity-100 translate-x-0"
              : "opacity-0 translate-x-5 pointer-events-none"
          }`}
        >
          <button className="text-lg font-semibold" onClick={onRemove}>Remove</button>
          {/* ✅ Toggle between Select All and Unselect All */}
          {allSelected ? (
            <button className="text-lg font-semibold" onClick={onUnselectAll}>Unselect All</button>
          ) : (
            <button className="text-lg font-semibold" onClick={onSelectAll}>Select All</button>
          )}
        </div>

        <button
          className="text-lg font-semibold ml-5 transition-transform duration-300 hover:scale-110 text-teal-500"
          onClick={() => setIsEditing(!isEditing)}
        >
          <MdOutlineEdit size={30} />
        </button>
      </div>
      <hr className="mx-10 border border-teal-300" />
    </>
  );
}

export default SettingNavigation;