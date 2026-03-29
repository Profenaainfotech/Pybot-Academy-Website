import React from "react";
import "../Css_files/MLint1.css";
import heroBg from "../images/mling1.jpg";

const MLint1 = () => {
  return (
    <section
      className="mli-hero"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* 🔥 BLACK + BLUR OVERLAY */}
      <div className="mli-overlay"></div>

      <div className="mli-hero-container">
        <div className="mli-hero-content">

          <p className="mli-tag">🤖 Machine Learning Internship</p>

          <h1>
            Master <span>Machine Learning</span><br />
            with Real-Time Projects
          </h1>

          <h3 className="mli-subtitle">
            Learn Algorithms, Models & AI Concepts Hands-On
          </h3>

          <p className="mli-description">
            Build a strong foundation in Machine Learning by working on
            real-world datasets, creating predictive models, and gaining
            practical experience with industry tools and techniques.
          </p>

          {/* 🔥 FEATURE CARDS */}
          <div className="mli-features">
            <div className="mli-feature-card">⏳ 6+ Weeks Program</div>
            <div className="mli-feature-card">📊 10+ Projects</div>
            <div className="mli-feature-card">🎓 Certification</div>
            <div className="mli-feature-card">💼 Career Ready Skills</div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default MLint1;