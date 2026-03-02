import AnimatedCheckbox from "./Icons/AnimatedCheckbox";

function ListComponent({ checkList, isChecked, onToggle, isEditing, isSelected, onSelect }) {
  return (
    <div
      className={`flex items-center justify-between h-10 px-10 py-10 my-2 rounded-lg transition-colors duration-200 
        ${isEditing ? "cursor-pointer" : ""}
        ${isSelected ? "bg-teal-500/20 border border-teal-400" : ""}
      `}
      onClick={isEditing ? onSelect : undefined}
    >
      <span className="ml-3 text-xl text-white">{checkList}</span>
      {!isEditing && <AnimatedCheckbox isChecked={isChecked} onToggle={onToggle} />}
    </div>
  );
}

export default ListComponent;