import React from "react";
import "../Css_files/MachineL1.css";
import heroBg from "../images/ml-bg.jpg"; 

const MachineL1 = () => {
  return (
    <section
      className="ml-hero"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* 🔥 BLACK + BLUR OVERLAY */}
      <div className="ml-overlay"></div>

      <div className="ml-hero-container">
        <div className="ml-hero-content">

          <p className="ml-tag">Machine Learning Certification</p>

          <h1>
            Build Smart Systems with <br />
            <span>Machine Learning</span>
          </h1>

          <h3 className="ml-subtitle">
            Learn Predictive Models & AI Algorithms with Real Projects
          </h3>

          <p className="ml-description">
            Gain hands-on experience in data-driven decision making,
            predictive modeling, and machine learning techniques.
            Work on real-world datasets and build intelligent systems
            used in modern industries.
          </p>

          {/* 🔥 FEATURE CARDS */}
          <div className="ml-features">
            <div className="ml-feature-card">🤖 ML Projects</div>
            <div className="ml-feature-card">📊 Data Models</div>
            <div className="ml-feature-card">🎓 Certification</div>
            <div className="ml-feature-card">💼 Placement Support</div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default MachineL1;