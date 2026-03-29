import React from "react";
import "../Css_files/Artint1.css";
import heroBg from "../images/ai-bg.jpg"; 

const Artint1 = () => {
  return (
    <section
      className="ai-hero"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* 🔥 BLACK + BLUR OVERLAY */}
      <div className="ai-overlay"></div>

      <div className="ai-hero-container">
        <div className="ai-hero-content">

          <p className="ai-tag">Artificial Intelligence Course</p>

          <h1>
            Learn <span>Artificial Intelligence</span><br />
           
          </h1>

          <h3 className="ai-subtitle">
            Master Machine Learning & Deep Learning with Real Projects
          </h3>

          <p className="ai-description">
            Gain in-demand AI skills by working on real-world applications.
            Learn how to build intelligent systems, automate tasks, and
            solve complex problems using cutting-edge technologies.
          </p>

          {/* 🔥 FEATURE CARDS (same style) */}
          <div className="ai-features">
            <div className="ai-feature-card">🤖 AI Projects</div>
            <div className="ai-feature-card">🎓 Certification</div>
            <div className="ai-feature-card">💼 Placement Support</div>
            <div className="ai-feature-card">📊 Real-world Use Cases</div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Artint1;