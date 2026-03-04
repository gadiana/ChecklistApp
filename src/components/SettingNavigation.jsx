import { MdOutlineEdit, MdClose, MdArchive, MdUnarchive, MdDelete, MdList } from "react-icons/md";

function SettingNavigation({
  isEditing,
  setIsEditing,
  onRemove,
  onSelectAll,
  onUnselectAll,
  allSelected,
  openArchive,
  isArchiveView,
  onArchiveSelected,
  onUnarchiveSelected,
}) {
  return (
    <div className="border-b border-gray-800/80 bg-gray-900/95 backdrop-blur-sm">
      {/* Main header row */}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold tracking-widest uppercase text-teal-400">
            {isArchiveView ? "Archives" : "Checklist"}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Archive/List toggle — always visible */}
          <button
            onClick={openArchive}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-200
              ${isArchiveView
                ? "bg-teal-400/10 text-teal-400 hover:bg-teal-400/20 border border-teal-400/20"
                : "bg-yellow-400/10 text-yellow-400 hover:bg-yellow-400/20 border border-yellow-400/20"
              }`}
          >
            {isArchiveView ? <MdList size={13} /> : <MdArchive size={13} />}
            <span className="hidden sm:inline">{isArchiveView ? "Lists" : "Archives"}</span>
          </button>

          {/* Edit toggle */}
          <button
            onClick={() => setIsEditing(!isEditing)}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 border ${
              isEditing
                ? "text-teal-400 bg-teal-400/10 border-teal-400/30 hover:bg-teal-400/20"
                : "text-gray-500 bg-gray-800/50 border-gray-700/50 hover:text-teal-400 hover:bg-gray-800 hover:border-gray-600"
            }`}
          >
            {isEditing ? <MdClose size={14} /> : <MdOutlineEdit size={14} />}
            <span className="hidden sm:inline">{isEditing ? "Done" : "Edit"}</span>
          </button>
        </div>
      </div>

      {/* Action toolbar — slides in when editing */}
      {isEditing && (
        <div className="flex items-center justify-between px-4 py-2 bg-gray-800/40 border-t border-gray-800/60 gap-2 flex-wrap">
          {/* Select controls */}
          <button
            onClick={allSelected ? onUnselectAll : onSelectAll}
            className="text-xs text-gray-400 hover:text-teal-400 transition-colors px-2 py-1 rounded-md hover:bg-gray-800"
          >
            {allSelected ? "Deselect all" : "Select all"}
          </button>

          {/* Action buttons */}
          <div className="flex items-center gap-1.5 flex-wrap justify-end">
            {isArchiveView ? (
              <button
                onClick={onUnarchiveSelected}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-teal-400/10 text-teal-400 hover:bg-teal-400/20 border border-teal-400/20 transition-all duration-200"
              >
                <MdUnarchive size={13} />
                <span>Unarchive</span>
              </button>
            ) : (
              <button
                onClick={onArchiveSelected}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-yellow-400/10 text-yellow-400 hover:bg-yellow-400/20 border border-yellow-400/20 transition-all duration-200"
              >
                <MdArchive size={13} />
                <span>Archive</span>
              </button>
            )}
            <button
              onClick={onRemove}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-red-400/10 text-red-400 hover:bg-red-400/20 border border-red-400/20 transition-all duration-200"
            >
              <MdDelete size={13} />
              <span>Remove</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default SettingNavigation;