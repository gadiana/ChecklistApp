export function saveChecklist(items) {
  localStorage.setItem("checklist_storage", JSON.stringify(items));
}

export function getChecklist() {
  const data = localStorage.getItem("checklist_storage");
  return data ? JSON.parse(data) : [];
}

export function addItem(item) {
  const list = getChecklist();
  const updated = [...list, item];
  saveChecklist(updated);
  return updated;
}

export function toggleItem(index) {
  const list = getChecklist();
  if (list[index]) {
    list[index].isChecked = !list[index].isChecked;
    saveChecklist(list);
  }
  return list;
}

export function deleteItem(index) {
  const list = getChecklist();
  const updated = list.filter((_, i) => i !== index);
  saveChecklist(updated);
  return updated;
}

export function clearChecklist() {
  localStorage.removeItem("checklist_storage");
}

export function removeItems(indexes) {
  const list = getChecklist();
  const updated = list.filter((_, i) => !indexes.includes(i));
  saveChecklist(updated);
  return updated;
}

export const archiveItems = (selectedIndexes) => {
  const checklist = getChecklist();
  const updated = checklist.map((item, index) =>
    selectedIndexes.includes(index) ? { ...item, isArchived: true } : item,
  );
  saveChecklist(updated);
  return updated;
};

export const unarchiveItems = (selectedIndexes) => {
  const checklist = getChecklist();
  const updated = checklist.map((item, index) =>
    selectedIndexes.includes(index) ? { ...item, isArchived: false } : item
  );
  saveChecklist(updated);
  return updated;
};