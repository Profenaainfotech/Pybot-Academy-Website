import React from "react";
import "../Css_files/Summer_Intern.css";
import heroBg from "../images/summer-intern.jpg"; 

const Summer_Intern = () => {
  return (
    <section
      className="si-hero"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* 🔥 BLACK + BLUR OVERLAY */}
      <div className="si-overlay"></div>

      <div className="si-hero-container">
        <div className="si-hero-content">

          <p className="si-tag">Summer Internship Program</p>

          <h1>
            Build Your Career with <br />
            <span>Summer Internship</span>
          </h1>

          <h3 className="si-subtitle">
            Learn, Build & Gain Real Industry Experience
          </h3>

          <p className="si-description">
            Join our Summer Internship Program to gain hands-on experience
            in real-time projects. Enhance your technical skills, work with
            industry experts, and build a strong portfolio to kickstart your career.
          </p>

          {/* 🔥 FEATURE CARDS */}
          <div className="si-features">
            <div className="si-feature-card">🌞 2-3 Months Program</div>
            <div className="si-feature-card">💻 Live Projects</div>
            <div className="si-feature-card">🎓 Certification</div>
            <div className="si-feature-card">💼 Career Guidance</div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Summer_Intern;