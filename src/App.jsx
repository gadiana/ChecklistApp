import "./App.css";
import AddCheckListComponent from "./components/AddCheckListComponent";
import CheckListBox from "./components/CheckListBox";
import { useState } from "react";

function App() {
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <>
      <div className="flex flex-col items-center">
        <h1 className="m-3 text-3xl font-bold text-teal-300">My Checklist App</h1>
        <AddCheckListComponent refreshKey={refreshKey} setRefreshKey={setRefreshKey} />
        <CheckListBox refreshKey={refreshKey} />
      </div>
    </>
  );
}

export default App;