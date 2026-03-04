import "./App.css";
import AddCheckListComponent from "./components/AddCheckListComponent";
import CheckListBox from "./components/CheckListBox";
import ArchiveBox from "./components/ArchiveBox";
import {getChecklist} from "./Helper/LocalStorage";
import { useState } from "react";

function App() {
  const [refreshKey, setRefreshKey] = useState(0);
  const [isArchived, setIsArchived] = useState(false);

  const handleopenArchiveBox = () => {
    setIsArchived(!isArchived);
  };

  const storages = getChecklist();

  console.log(storages);

  return (
  <div className="min-h-screen bg-gray-950 flex flex-col items-center px-4 py-8 sm:py-12">
    <AddCheckListComponent refreshKey={refreshKey} setRefreshKey={setRefreshKey} />
    {isArchived ? (
      <ArchiveBox
        refreshKey={refreshKey}
        isArchiveView={isArchived}
        onOpenArchive={handleopenArchiveBox}
      />
    ) : (
      <CheckListBox
        refreshKey={refreshKey}
        isArchiveView={isArchived} 
        onOpenArchive={handleopenArchiveBox} 
      />
    )}
  </div>
);
}

export default App;