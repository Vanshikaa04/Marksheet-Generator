import React, { useState, useContext, useEffect, useRef } from "react";
import { MarksheetContext } from "../context/MarksheetContext";
import MarksheetCard from "../components/MarksheetCard";

const emptySubjects = [
  { name: "Maths", marks: "" },
  { name: "English", marks: "" },
  { name: "Gujarati", marks: "" },
  { name: "Hindi", marks: "" },
  { name: "Science", marks: "" },
  { name: "Social Science", marks: "" },
];

const Marksheet = () => {
  const { addMarksheet } = useContext(MarksheetContext);

  const [studentName, setStudentName] = useState("");
  const [studentClass, setStudentClass] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [subjects, setSubjects] = useState(emptySubjects);
  const [generatedSheet, setGeneratedSheet] = useState(null);
  const [error, setError] = useState("");

  const nameInputRef = useRef(null);
  const resultRef = useRef(null);

  // Focus on first input when component mounts
  useEffect(() => {
    if (nameInputRef.current) {
      nameInputRef.current.focus();
    }
  }, []);

  const handleSubjectMarksChange = (index, value) => {
    setSubjects((prev) =>
      prev.map((subj, i) =>
        i === index ? { ...subj, marks: value } : subj
      )
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!studentName.trim() || !studentClass.trim()) {
      setError("Please fill in student name and class.");
      return;
    }

    const marksNumbers = [];
    for (let i = 0; i < subjects.length; i++) {
      const m = Number(subjects[i].marks);
      if (isNaN(m) || subjects[i].marks === "") {
        setError("Please enter valid numeric marks for all subjects.");
        return;
      }
      if (m < 0 || m > 100) {
        setError("Marks should be between 0 and 100.");
        return;
      }
      marksNumbers.push(m);
    }

    const total = marksNumbers.reduce((sum, v) => sum + v, 0);
    const percentage = total / subjects.length;

    // ✅ Pass/Fail logic:
    // Fail if ANY subject < 33 OR overall percentage < 33
    const isFail =
      marksNumbers.some((m) => m < 33) || percentage < 33;
    const result = isFail ? "Fail" : "Pass";

    const data = {
      studentName,
      studentClass,
      rollNo,
      subjects,
      total,
      percentage: percentage.toFixed(2),
      result,
    };

    setGeneratedSheet(data);
    addMarksheet(data);

    setTimeout(() => {
      if (resultRef.current) {
        resultRef.current.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  const handleReset = () => {
    setStudentName("");
    setStudentClass("");
    setRollNo("");
    setSubjects(emptySubjects);
    setGeneratedSheet(null);
    setError("");
    if (nameInputRef.current) {
      nameInputRef.current.focus();
    }
  };

  return (
    <div className="page-container">
      <div className="form-header">
        <h2 className="card-title">Marksheet Generator</h2>
        <p className="card-subtitle">
          Fill in the student details and enter marks for each subject to generate a marksheet.
        </p>
      </div>

      {/* Column form with 2 separate cards */}
      <form className="form-columns" onSubmit={handleSubmit}>
        {/* Card 1: Student Details */}
        <section className="card form-card">
          <h3 className="section-title">Student Details</h3>
          <div className="form-column-content">
            <div className="form-group">
              <label>Student Name</label>
              <input
                ref={nameInputRef}
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="e.g. Vanshika Wadhwani"
              />
            </div>
            <div className="form-group">
              <label>Class</label>
              <input
                type="text"
                value={studentClass}
                onChange={(e) => setStudentClass(e.target.value)}
                placeholder="e.g. 10 A"
              />
            </div>
            <div className="form-group">
              <label>Roll No.</label>
              <input
                type="text"
                value={rollNo}
                onChange={(e) => setRollNo(e.target.value)}
                placeholder="Optional"
              />
            </div>
          </div>
        </section>

        {/* Card 2: Subject Marks */}
        <section className="card form-card">
          <h3 className="section-title">Subject Marks</h3>
          <p className="small-muted">
            Enter marks out of 100 for each subject.
          </p>

          <div className="subjects-grid">
            {subjects.map((subj, index) => (
              <div className="subject-card" key={index}>
                <div className="form-group">
                  <label>Subject</label>
                  <div className="subject-name-fixed">{subj.name}</div>
                </div>
                <div className="form-group">
                  <label>Marks (out of 100)</label>
                  <input
                    type="number"
                    value={subj.marks}
                    onChange={(e) =>
                      handleSubjectMarksChange(index, e.target.value)
                    }
                    placeholder="e.g. 85"
                  />
                </div>
              </div>
            ))}
          </div>

          {error && <div className="error-box">{error}</div>}

          <div className="form-actions">
            <button type="submit" className="btn primary">
              Generate Marksheet
            </button>
            <button
              type="button"
              className="btn secondary"
              onClick={handleReset}
            >
              Reset
            </button>
          </div>
        </section>
      </form>

      {generatedSheet && (
        <section className="card" ref={resultRef}>
          <h3 className="section-title">Generated Marksheet</h3>
          <MarksheetCard data={generatedSheet} highlight />
        </section>
      )}
    </div>
  );
};

export default Marksheet;
