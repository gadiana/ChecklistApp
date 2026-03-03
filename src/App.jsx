import "./App.css";
import AddCheckListComponent from "./components/AddCheckListComponent";
import CheckListBox from "./components/CheckListBox";
import { useState } from "react";

function App() {
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col items-center px-4 py-8 sm:py-12">
      <AddCheckListComponent refreshKey={refreshKey} setRefreshKey={setRefreshKey} />
      <CheckListBox refreshKey={refreshKey} />
    </div>
  );
}

export default App;