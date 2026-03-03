import React, { useEffect, useState } from "react";
import ListComponent from "./ListComponent";
import { getChecklist, toggleItem, removeItems } from "../Helper/LocalStorage";
import SettingNavigation from "./SettingNavigation";

function CheckListBox({ refreshKey }) {
  const [checklist, setChecklist] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);

  useEffect(() => {
    setChecklist(getChecklist());
  }, [refreshKey]);

  const handleSelectItem = (index) =>
    setSelectedItems((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );

  const handleSelectAll = () => setSelectedItems(checklist.map((_, i) => i));
  const handleUnselectAll = () => setSelectedItems([]);
  const allSelected = checklist.length > 0 && selectedItems.length === checklist.length;

  const handleRemove = () => {
    setChecklist(removeItems(selectedItems));
    setSelectedItems([]);
    setIsEditing(false);
  };

  return (
    <div className="w-full max-w-sm sm:max-w-md md:max-w-lg flex flex-col border border-gray-800 rounded-xl bg-gray-900 overflow-hidden">
      <SettingNavigation
        isEditing={isEditing}
        setIsEditing={setIsEditing}
        onRemove={handleRemove}
        onSelectAll={handleSelectAll}
        onUnselectAll={handleUnselectAll}
        allSelected={allSelected}
      />
      <div className="flex-1 overflow-y-auto divide-y divide-gray-800/50">
        {checklist.length === 0 ? (
          <p className="text-center text-gray-600 text-sm py-12">No tasks yet. Add one above!</p>
        ) : (
          checklist.map((item, index) => (
            <ListComponent
              key={index}
              checkList={item.task}
              isChecked={item.isChecked}
              isEditing={isEditing}
              isSelected={selectedItems.includes(index)}
              onSelect={() => handleSelectItem(index)}
              onToggle={() => setChecklist(toggleItem(index))}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default CheckListBox;