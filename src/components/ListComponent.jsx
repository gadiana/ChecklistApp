import AnimatedCheckbox from "./Icons/AnimatedCheckbox";

function ListComponent({ checkList, isChecked, onToggle, isEditing, isSelected, onSelect, disableToggle }) {
  return (
    <div
      className={`flex items-center justify-between px-4 py-3 transition-all duration-150
        ${isEditing ? "cursor-pointer" : ""}
        ${isSelected ? "bg-teal-500/10" : isEditing ? "hover:bg-gray-800/50" : "hover:bg-gray-800/30"}
      `}
      onClick={isEditing ? onSelect : undefined}
    >
      <div className="flex items-center gap-3 min-w-0">
        {isEditing && (
          <div className={`w-4 h-4 rounded-full border-2 flex-shrink-0 transition-colors ${
            isSelected ? "border-teal-400 bg-teal-400" : "border-gray-600"
          }`} />
        )}
        <span className={`text-sm sm:text-base truncate transition-colors ${
          isChecked ? "line-through text-gray-600" : "text-gray-200"
        }`}>
          {checkList}
        </span>
      </div>
      {!disableToggle && (                                      // 👈 hide checkbox if disabled
        <div className="flex-shrink-0 ml-3">
          <AnimatedCheckbox
            isChecked={isChecked}
            onToggle={isEditing ? () => {} : onToggle}
          />
        </div>
      )}
    </div>
  );
}

export default ListComponent;