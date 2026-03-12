/*  About us    */

import React from "react";
import "./AboutUs.css";

function AboutUs() {
  return (
    <div className="about-page">

      <h1>AboutUs RideEasy</h1>

      <p>
        RideEasy is a smart bike rental platform that allows people to rent
        bikes easily and travel freely. Our goal is to provide affordable,
        reliable, and comfortable bike rentals for daily commuting,
        weekend trips, and city exploration.
      </p>

      <div className="about-cards">

        <div className="about-card">
          <h3>Our Mission</h3>
          <p>
            To make transportation simple and affordable through easy
            bike rentals available anytime.
          </p>
        </div>

        <div className="about-card">
          <h3>Our Vision</h3>
          <p>
            To become the most trusted bike rental platform helping
            people travel conveniently.
          </p>
        </div>

        <div className="about-card">
          <h3>Why Choose Us</h3>
          <p>
            Affordable pricing, quality bikes, easy booking process,
            and excellent customer support.
          </p>
        </div>

      </div>

    </div>
  );
}
export default AboutUs;