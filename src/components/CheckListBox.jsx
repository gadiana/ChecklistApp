import React from "react";
import ListComponent from "./ListComponent";
import { getChecklist, toggleItem, removeItems } from "../Helper/LocalStorage";
import { useEffect, useState } from "react";
import SettingNavigation from "./SettingNavigation";

function CheckListBox({ refreshKey }) {
  const [checklist, setChecklist] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);

  useEffect(() => {
    const data = getChecklist();
    setChecklist(data);
  },[refreshKey]);

  const handleSelectItem = (index) => {
    setSelectedItems((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index],
    );
  };

  const handleSelectAll = () => {
    setSelectedItems(checklist.map((_, i) => i));
  };

  const handleUnselectAll = () => {
    setSelectedItems([]);
  };

  const allSelected = selectedItems.length === checklist.length;

  const handleRemove = () => {
    const updated = removeItems(selectedItems);
    setChecklist(updated);
    setSelectedItems([]);
    setIsEditing(false);
  };

  return (
    <div className="w-full md:w-200 lg:w-200 xl:w-200 h-190 md:border md:border-2 border-teal-300 m-3 rounded-lg">
      <SettingNavigation
        isEditing={isEditing}
        setIsEditing={setIsEditing}
        onRemove={handleRemove}
        onSelectAll={handleSelectAll}
        onUnselectAll={handleUnselectAll}
        allSelected={allSelected}
      />
      <br />
      {checklist.map((item, index) => (
        <ListComponent
          key={index}
          checkList={item.task}
          isChecked={item.isChecked}
          isEditing={isEditing}
          isSelected={selectedItems.includes(index)}
          onSelect={() => handleSelectItem(index)}
          onToggle={() => {
            const updatedList = toggleItem(index);
            setChecklist(updatedList);
          }}
        />
      ))}
    </div>
  );
}

export default CheckListBox;
