import React, { useState } from "react";
import "./ResumeNavbar.css";

function ResumeNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">

      {/* LEFT SIDE */}
      <div className="left">
        <div className="name-badge">
          <a href="#home" className="name-link">
            <h1>Sudhanshu Thakur</h1>
          </a>
        </div>
      </div>

      {/* HAMBURGER (Visible on small screens) */}
      <div
        className={`hamburger ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* RIGHT SIDE MENU */}
      <nav className={`right ${menuOpen ? "open" : ""}`}>

        <button className="cssbuttons-io-button">
          Resume
          <span className="icon">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </span>
        </button>

        <button className="cssbuttons-io-button">
          Projects
          <span className="icon">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </span>
        </button>

        <button className="cssbuttons-io-button">
          Contact
          <span className="icon">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </span>
        </button>

      </nav>
    </header>
  );
}

export default ResumeNavbar;
