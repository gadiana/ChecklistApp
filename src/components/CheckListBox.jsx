import React, { useEffect, useState } from "react";
import ListComponent from "./ListComponent";
import {
  getChecklist,
  toggleItem,
  removeItems,
  archiveItems,
} from "../Helper/LocalStorage";
import SettingNavigation from "./SettingNavigation";

function CheckListBox({ refreshKey, isArchiveView, onOpenArchive }) {
  const [checklist, setChecklist] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);

  useEffect(() => {
    setChecklist(getChecklist());
  }, [refreshKey]);

  const visibleItems = checklist
    .map((item, originalIndex) => ({ ...item, originalIndex }))
    .filter((item) => !item.isArchived);

  const handleSelectItem = (index) =>
    setSelectedItems((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index],
    );

  const handleSelectAll = () =>
    setSelectedItems(visibleItems.map((item) => item.originalIndex));
  const handleUnselectAll = () => setSelectedItems([]);
  const allSelected =
    visibleItems.length > 0 && selectedItems.length === visibleItems.length;

  const handleRemove = () => {
    setChecklist(removeItems(selectedItems));
    setSelectedItems([]);
    setIsEditing(false);
  };

  const handleArchiveSelected = () => {
    setChecklist(archiveItems(selectedItems));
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
        isArchiveView={isArchiveView}
        openArchive={onOpenArchive}
        onArchiveSelected={handleArchiveSelected}
      />
      <div className="flex-1 overflow-y-auto divide-y divide-gray-800/50">
        {visibleItems.length === 0 ? (
          <p className="text-center text-gray-600 text-sm py-12">
            No tasks yet. Add one above!
          </p>
        ) : (
          visibleItems.map((item) => (
            <ListComponent
              key={item.originalIndex}
              checkList={item.task}
              isChecked={item.isChecked}
              isEditing={isEditing}
              isSelected={selectedItems.includes(item.originalIndex)}
              onSelect={() => handleSelectItem(item.originalIndex)}
              onToggle={() => setChecklist(toggleItem(item.originalIndex))}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default CheckListBox;
