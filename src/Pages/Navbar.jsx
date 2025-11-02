import React, { useState } from "react";
import "../css/navbar.css";
import { NavLink, Link } from "react-router-dom";

function Navbar() {
  const [isNavbarOpen, setIsNavbarOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const toggleNavbar = () => setIsNavbarOpen((open) => !open);
  const closeNavbar = () => {
    setIsNavbarOpen(false);
    setActiveDropdown(null);
  };

  const toggleDropdown = (dropdownName) => {
    setActiveDropdown(activeDropdown === dropdownName ? null : dropdownName);
  };

  // Define dropdown items for each nav link
  const dropdownItems = {
    services: [
      { label: "Headshots", path: "/gallery/portrait" },
      { label: "Corprorate Photography", path: "/corporate-photography" },
      { label: "Video Production", path: "/video-production" }
    ],
    information: [
      { label: "About", path: "/about" },
      { label: "Why Chose Us", path: "/why-choose-us" },
      { label: "Contact", path: "/contact" },
      { label: "Blog", path: "/blog" },
    ]
  };

  return (
    <nav className="navbar text navbar-expand-lg navbar-light">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <img loading="eager" src="/logo.png" width="100" alt="Logo" />
        </Link>
        <button
          className="navbar-toggler custom-toggler"
          type="button"
          aria-expanded={isNavbarOpen}
          aria-controls="navbarNav"
          aria-label="Toggle navigation"
          onClick={toggleNavbar}
        >
          <span className="toggler-line"></span>
          <span className="toggler-line"></span>
          <span className="toggler-line"></span>
        </button>
        <div
          className={`collapse navbar-collapse${isNavbarOpen ? " show" : ""}`}
          id="navbarNav"
        >
          <ul className="navbar-nav ms-auto">
            {/* Services Dropdown */}
            
            <li className="nav-item dropdown">
              <button
                className={`nav-link dropdown-toggle ${activeDropdown === 'services' ? 'active' : ''}`}
                onClick={() => toggleDropdown('services')}
                aria-expanded={activeDropdown === 'services'}
              >
                Services
              </button>
              <ul className={`dropdown-menu${activeDropdown === 'services' ? ' show' : ''}`}>
                {dropdownItems.services.map((item, index) => (
                  <li key={index}>
                    <NavLink
                      to={item.path}
                      className="dropdown-item"
                      onClick={closeNavbar}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </li>

            {/* Pricing Dropdown */}
            {/* <NavLink 
              to="/pricing" 
              className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`} 
              onClick={closeNavbar}
            >
              Pricing
            </NavLink> */}

            {/* Information Dropdown */}
            <li className="nav-item dropdown">
              <button
                className={`nav-link dropdown-toggle ${activeDropdown === 'information' ? 'active' : ''}`}
                onClick={() => toggleDropdown('information')}
                aria-expanded={activeDropdown === 'information'}
              >
                Information
              </button>
              <ul className={`dropdown-menu${activeDropdown === 'information' ? ' show' : ''}`}>
                {dropdownItems.information.map((item, index) => (
                  <li key={index}>
                    <NavLink
                      to={item.path}
                      className="dropdown-item"
                      onClick={closeNavbar}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;