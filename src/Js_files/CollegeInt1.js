import React from "react";
import "../Css_files/CollegeInt1.css";
import heroBg from "../images/collegeint2.jpg";

const CollegeInt1 = () => {
  return (
    <section
      className="ci-hero"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* 🔥 BLACK + BLUR OVERLAY */}
      <div className="ci-overlay"></div>

      <div className="ci-hero-container">
        <div className="ci-hero-content">

          <p className="ci-tag">College Internship Program</p>

          <h1>
            Launch Your <span>Career</span><br />
            with College Internship 
          </h1>

          <h3 className="ci-subtitle">
            Gain Industry Skills & Work on Live Projects
          </h3>

          <p className="ci-description">
            Boost your career with structured college internship programs.
            Work on real-world projects, gain practical exposure, and build
            industry-ready skills that help you stand out in placements.
          </p>

          {/* 🔥 FEATURE CARDS (Converted from stats) */}
          <div className="ci-features">
            <div className="ci-feature-card">🎓 500+ Students Placed</div>
            <div className="ci-feature-card">🏢 50+ Partner Companies</div>
            <div className="ci-feature-card">💻 100+ Live Projects</div>
            <div className="ci-feature-card">💼 Career Support</div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CollegeInt1;