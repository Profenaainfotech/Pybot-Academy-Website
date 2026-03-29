import React from "react";
import "../Css_files/MLint3.css";

import img1 from "../images/project.jpg";
import img2 from "../images/mentor.jpg";
import img3 from "../images/training.jpg";
import img4 from "../images/certificate.jpg";
import img5 from "../images/career1.jpg";

const MLint3 = () => {
  return (
    <section className="ml3-section">

      {/* CENTER TITLE */}
      <div className="ml3-header">
        <h2>Why Choose Pybot for Machine Learning Internship?</h2>
        <p>
          Gain industry-ready skills with hands-on experience, expert mentorship,
          and real-world projects designed to boost your career.
        </p>
      </div>

      {/* CARDS */}
      <div className="ml3-grid">

        <div className="ml3-card">
          <img src={img1} alt="Projects" />
          <h4>Real-Time Projects</h4>
          <p>Work on real datasets and industry-level case studies.</p>
        </div>

        <div className="ml3-card">
          <img src={img2} alt="Mentorship" />
          <h4>Expert Mentorship</h4>
          <p>Guidance from experienced ML professionals.</p>
        </div>

        <div className="ml3-card">
          <img src={img3} alt="Training" />
          <h4>Hands-on Training</h4>
          <p>Practical learning approach with real implementation.</p>
        </div>

        <div className="ml3-card">
          <img src={img4} alt="Certificate" />
          <h4>Certification</h4>
          <p>Get recognized certification after completion.</p>
        </div>

        <div className="ml3-card">
          <img src={img5} alt="Career Support" />
          <h4>Placement Support</h4>
          <p>Career guidance and job assistance support.</p>
        </div>

      </div>

    </section>
  );
};

export default MLint3;