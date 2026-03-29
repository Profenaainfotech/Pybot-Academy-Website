import React from "react";
import "../Css_files/DataSci1.css";
import heroImg from "../images/datascihero.jpg";

const DataSci1 = () => {
  return (
    <section
      className="ds-hero"
      style={{ backgroundImage: `url(${heroImg})` }}
    >
      <div className="ds-overlay"></div>

      <div className="ds-hero-container">
        <div className="ds-hero-content">

          <h1>
            Become a <span>Data Science Expert</span>
          </h1>

          <h3 className="ds-subtitle">
            Master Python, Machine Learning & AI with Real-Time Projects
          </h3>

          <p className="ds-description">
            Transform your career with industry-focused Data Science training.
            Gain hands-on experience through real-world projects, build a strong
            portfolio, and get job-ready with expert guidance and placement support.
          </p>

          {/* 🔥 NEW FEATURES DESIGN */}
          <div className="ds-features">
            <div className="feature-card">🚀 Industry Projects</div>
            <div className="feature-card">🎓 Certification</div>
            <div className="feature-card">💼 Placement Support</div>
            <div className="feature-card">🧠 Interview Prep</div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default DataSci1;