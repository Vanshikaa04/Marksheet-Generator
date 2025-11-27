import React, { useContext } from "react";
import { MarksheetContext } from "../context/MarksheetContext";
import MarksheetCard from "../components/MarksheetCard";

const PreviousData = () => {
  const { marksheets } = useContext(MarksheetContext);

  return (
    <div className="page-container">
      <section className="card">
        <h2 className="card-title">Previous Marksheets</h2>
        <p className="card-subtitle">
          All marksheets generated earlier are shown here (saved in your
          browser&apos;s local storage).
        </p>

        {marksheets.length === 0 ? (
          <p className="empty-text">No marksheets yet. Create one in the Marksheet tab.</p>
        ) : (
          <div className="marksheet-list">
            {marksheets.map((sheet) => (
              <MarksheetCard key={sheet.id} data={sheet} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default PreviousData;
