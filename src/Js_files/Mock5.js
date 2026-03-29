import React from "react";
import "../Css_files/Mock5.css";

import img1 from "../images/mock1.jpeg";
import img2 from "../images/mock2.jpeg";
import img3 from "../images/pybot1.jpg";

const Mock5 = () => {
  return (
    <section className="mock-section">
      <h2 className="mock-heading">🎯 Mock Interviews</h2>

      <p className="mock-subtext">
        Experience real-time interview practice with expert guidance and structured sessions.
      </p>

      <div className="mock-cards">
        <div className="mock-card">
          <div className="image-box">
            <img src={img1} alt="Mock Interview 1" />
          </div>
          <h4>Technical Round</h4>
        </div>

        

        <div className="mock-card">
          <div className="image-box">
            <img src={img3} alt="Mock Interview 3" />
          </div>
          <h4>Group Discussion</h4>
        </div>

        <div className="mock-card">
          <div className="image-box">
            <img src={img2} alt="Mock Interview 2" />
          </div>
          <h4>HR Interview</h4>
        </div>
      </div>
    </section>
  );
};

export default Mock5;