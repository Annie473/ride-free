

import React from "react";
import { Link } from 'react-router-dom';




/* Navbar */

function Navbar() {
  return (
    <nav className="navbar">
      
   <div className="logo-section">
          <img src="https://img.freepik.com/free-vector/hand-drawn-car-biker-logo-design_23-2149936367.jpg?semt=ais_rp_50_assets&w=740&q=80" alt="RideEasy" className="logo-img"/>
        <h2>RideEasy</h2>
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">AboutUs</Link>
        <Link to="/bikes">Bikes</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/register">Register</Link>
        <Link to="/login">Login</Link>
      </div>
    </nav>
  );
}

export default Navbar;