import React from "react";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">FindPlayer</div>
      <div className="nav-links">
        <a href="#">About</a>
        <a href="#">Contact Us</a>
        <a href="#">Support</a>
        <a href="#">Login</a>
      </div>
    </nav>
  );
}

export default Navbar;
