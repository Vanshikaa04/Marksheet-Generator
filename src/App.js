import React, { useState } from "react";
import { MarksheetProvider } from "./context/MarksheetContext";
import Navbar from "./components/Navbar";
import Marksheet from "./pages/Marksheet";
import PreviousData from "./pages/PreviousData";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("marksheet"); // "marksheet" | "previous"

  return (
    <MarksheetProvider>
      <div className="app-container">
        <Navbar activeTab={activeTab} onChangeTab={setActiveTab} />
        <main className="main-content">
          {activeTab === "marksheet" ? <Marksheet /> : <PreviousData />}
        </main>
      </div>
    </MarksheetProvider>
  );
}

export default App;
