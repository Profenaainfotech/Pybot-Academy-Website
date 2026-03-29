import React from "react";
import "../Css_files/Artint2.css";

const Artint2 = () => {
  return (
    <section className="ai2-section">
      <div className="ai2-container">

        {/* TOP HEADER */}
        <div className="ai2-header">
          <h2>
            About <span>Artificial Intelligence</span>
          </h2>
          <p>
            A powerful technology shaping the future of industries and innovation.
          </p>
        </div>

        {/* BOTTOM CONTENT */}
        <div className="ai2-content">

          {/* LEFT STRIP */}
          <div className="ai2-strip">
            <div className="ai2-step">
              <span></span>
              <p>Data Learning</p>
            </div>

            <div className="ai2-step">
              <span></span>
              <p>Model Training</p>
            </div>

            <div className="ai2-step">
              <span></span>
              <p>Prediction</p>
            </div>

            <div className="ai2-step">
              <span></span>
              <p>Automation</p>
            </div>
          </div>

          {/* RIGHT TEXT */}
          <div className="ai2-text">
            <p>
              Artificial Intelligence (AI) enables machines to analyze data, 
              learn patterns, and make intelligent decisions with minimal human 
              intervention. It is widely used in industries such as healthcare, 
              finance, automation, and robotics.
            </p>

            <p>
              This course is designed to provide a strong foundation in AI 
              concepts, including machine learning, deep learning, and data 
              processing techniques. You will work on real-time projects and 
              gain practical exposure to industry tools.
            </p>

            <p>
              By the end of the program, you will be able to build intelligent 
              systems and apply AI techniques to solve real-world problems.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Artint2;