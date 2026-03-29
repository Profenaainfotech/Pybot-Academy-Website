import React from "react";
import "../Css_files/DataInt1.css";
import heroBg from "../images/datasci3.jpg";

const DataInt1 = () => {
  return (
    <section
      className="dsi-hero"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* 🔥 BLACK + BLUR OVERLAY */}
      <div className="dsi-overlay"></div>

      <div className="dsi-hero-container">
        <div className="dsi-hero-content">

          <p className="dsi-tag">🚀 Data Science Internship</p>

          <h1>
            Become a <span>Data Science Expert</span><br />
            with Real-Time Projects
          </h1>

          <h3 className="dsi-subtitle">
            Learn Data Analysis, ML & Visualization Hands-On
          </h3>

          <p className="dsi-description">
            Kickstart your career in Data Science with practical internship
            training. Work on real datasets, build machine learning models,
            and gain industry-level experience with expert guidance.
          </p>

          {/* 🔥 FEATURE CARDS */}
          <div className="dsi-features">
            <div className="dsi-feature-card">⏳ 4+ Weeks Program</div>
            <div className="dsi-feature-card">💻 Live Projects</div>
            <div className="dsi-feature-card">🎓 Certification</div>
            <div className="dsi-feature-card">📊 Real Data Practice</div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default DataInt1;