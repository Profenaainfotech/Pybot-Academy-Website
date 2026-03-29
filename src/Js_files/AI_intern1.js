import React from "react";
import "../Css_files/AI_intern1.css";
import heroBg from "../images/ai-intern.jpg";

const AI_Internship1 = () => {
  return (
    <section
      className="aii-hero"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* 🔥 BLACK + BLUR OVERLAY */}
      <div className="aii-overlay"></div>

      <div className="aii-hero-container">
        <div className="aii-hero-content">

          <p className="aii-tag">AI Internship Program</p>

          <h1>
            Master <span>Artificial Intelligence</span><br />
            with Real-Time Experience
          </h1>

          <h3 className="aii-subtitle">
            Work on Live Projects & Gain Industry-Level Skills
          </h3>

          <p className="aii-description">
            Kickstart your career in Artificial Intelligence with hands-on
            internship training. Build real-world projects, gain practical
            exposure, and develop job-ready skills guided by industry experts.
          </p>

          {/* 🔥 FEATURE CARDS */}
          <div className="aii-features">
            <div className="aii-feature-card">⏳ 3 Months Internship</div>
            <div className="aii-feature-card">💻 Live Projects</div>
            <div className="aii-feature-card">🎓 Certification</div>
            <div className="aii-feature-card">💼 Career Support</div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AI_Internship1;