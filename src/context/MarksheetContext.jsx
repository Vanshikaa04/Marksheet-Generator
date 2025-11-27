import React, { createContext, useState, useEffect } from "react";

export const MarksheetContext = createContext();

export const MarksheetProvider = ({ children }) => {
  const [marksheets, setMarksheets] = useState(() => {
    const saved = localStorage.getItem("marksheets");
    return saved ? JSON.parse(saved) : [];
  });

  // useEffect to sync with localStorage
  useEffect(() => {
    localStorage.setItem("marksheets", JSON.stringify(marksheets));
  }, [marksheets]);

  const addMarksheet = (data) => {
    const newSheet = {
      id: Date.now(),
      createdAt: new Date().toISOString(),
      ...data,
    };
    setMarksheets((prev) => [newSheet, ...prev]);
  };

  return (
    <MarksheetContext.Provider value={{ marksheets, addMarksheet }}>
      {children}
    </MarksheetContext.Provider>
  );
};
