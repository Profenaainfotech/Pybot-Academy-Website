import React from "react";
import "../Css_files/CollegeInt3.css";

const CollegeInt3 = () => {
  return (
    <section className="adv-section">

      {/* CENTER TITLE */}
      <h2 className="adv-title">
        Advantages of Doing College Internships
      </h2>

      {/* GRID CARDS */}
      <div className="adv-grid">

        <div className="adv-card">
          
          <p>Gain practical knowledge beyond textbooks</p>
        </div>

        <div className="adv-card">
          
          <p>Build a strong professional network</p>
        </div>

        <div className="adv-card">
          
          <p>Improve communication and teamwork skills</p>
        </div>

        <div className="adv-card">
          
          <p>Boost confidence in real work environments</p>
        </div>

        <div className="adv-card">
          
          <p>Enhance your resume and job opportunities</p>
        </div>

        {/* ✅ NEW POINT ADDED */}
        <div className="adv-card">
          
          <p>Gain real industry exposure and career clarity</p>
        </div>

      </div>

    </section>
  );
};

export default CollegeInt3;