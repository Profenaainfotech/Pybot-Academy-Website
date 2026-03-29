import React from "react";
import "../Css_files/DataAna1.css";
import heroBg from "../images/dataana13.jpg";

const DataAna1 = () => {
  return (
    <section
      className="da-hero"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* 🔥 STRONG BLUR OVERLAY */}
      <div className="da-overlay"></div>

      <div className="da-hero-container">
        <div className="da-hero-content">

          <h1>
            Become a <span>Data Analytics Expert</span>
          </h1>

          <h3 className="da-subtitle">
            Master Excel, SQL & Power BI with Real-Time Projects
          </h3>

          <p className="da-description">
            Learn how to transform raw data into meaningful insights.
            Work on real-time dashboards, reports, and business use-cases
            to become a job-ready Data Analyst.
          </p>

          {/* SAME FEATURE CARDS */}
          <div className="da-features">
            <div className="da-feature-card">📊 Dashboard Projects</div>
            <div className="da-feature-card">📑 Certification</div>
            <div className="da-feature-card">💼 Placement Support</div>
            <div className="da-feature-card">📈 Business Insights</div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default DataAna1;