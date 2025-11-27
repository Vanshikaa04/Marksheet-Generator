import React from "react";

const formatDateTime = (iso) => {
  const d = new Date(iso);
  return d.toLocaleString();
};

const MarksheetCard = ({ data, highlight = false }) => {
  const {
    studentName,
    studentClass,
    rollNo,
    subjects,
    total,
    percentage,
    result,
    createdAt,
  } = data;

  return (
    <div className={highlight ? "marksheet-card marksheet-card-highlight" : "marksheet-card"}>
      <div className="marksheet-header">
        <div>
          <h3>{studentName}</h3>
          <p className="muted">
            Class: <strong>{studentClass}</strong>{" "}
            {rollNo && (
              <>
                | Roll No: <strong>{rollNo}</strong>
              </>
            )}
          </p>
        </div>
        {createdAt && (
          <span className="created-time">Generated: {formatDateTime(createdAt)}</span>
        )}
      </div>

      <table className="marksheet-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Subject</th>
            <th>Marks</th>
          </tr>
        </thead>
        <tbody>
          {subjects.map((subj, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{subj.name || `Subject ${index + 1}`}</td>
              <td>{subj.marks}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="marksheet-footer">
        <div>
          <p>
            Total Marks: <strong>{total}</strong>
          </p>
          <p>
            Percentage: <strong>{percentage}%</strong>
          </p>
        </div>
        <div className={result === "Pass" ? "badge pass" : "badge fail"}>
          {result}
        </div>
      </div>
    </div>
  );
};

export default MarksheetCard;
