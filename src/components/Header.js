import React, { useState } from "react";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header>
      <div className="container nav-container">
        <a href="#home" className="logo" onClick={closeMenu}>
          <div className="logo-icon">A</div>
          <div className="logo-text">
            Audigy<span>Tech</span>
          </div>
        </a>

        <div className="mobile-toggle" onClick={toggleMenu}>
          <i className={`fas ${menuOpen ? "fa-times" : "fa-bars"}`} />
        </div>

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#why-choose" onClick={closeMenu}>Why Us</a>
          <a href="#process" onClick={closeMenu}>Process</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
