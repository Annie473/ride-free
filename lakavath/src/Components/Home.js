
/* Home Page */

import React from "react";
import { Link } from 'react-router-dom';
import "./Home.css";

function Home() {
  return (

    <div className="home">

      <div className="hero-section">

        <h1>Welcome to RideEasy Bike Rentals</h1>

        <p>
          Rent the best bikes at affordable prices and explore the city
          with comfort and freedom.
        </p>

        <div className="home-buttons">

          <Link to="/register">
            <button className="btn">Register</button>
          </Link>

          <Link to="/login">
            <button className="btn-outline">Login</button>
          </Link>

        </div>

      </div>

    </div>

  );
}

export default Home;