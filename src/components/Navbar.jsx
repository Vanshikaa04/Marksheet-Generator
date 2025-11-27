import React from "react";

const Navbar = ({ activeTab, onChangeTab }) => {
  return (
    <header className="navbar">
      <div className="navbar-brand">
        <span className="logo-dot" />
        <span className="logo-text">Student Marksheet Portal</span>
      </div>
      <nav className="navbar-links">
        <button
          className={
            activeTab === "marksheet"
              ? "nav-button nav-button-active"
              : "nav-button"
          }
          onClick={() => onChangeTab("marksheet")}
        >
          Marksheet
        </button>
        <button
          className={
            activeTab === "previous"
              ? "nav-button nav-button-active"
              : "nav-button"
          }
          onClick={() => onChangeTab("previous")}
        >
          Previous Data
        </button>
      </nav>
    </header>
  );
};

export default Navbar;
