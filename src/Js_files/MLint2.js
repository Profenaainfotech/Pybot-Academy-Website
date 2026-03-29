import React from "react";
import "../Css_files/MLint2.css";
import aboutImg from "../images/mlimg2.jpg";

const MLint2 = () => {
  return (
    <section className="ml2-section">

      {/* TITLE CENTER */}
      <div className="ml2-header">
        <h2>About Machine Learning Internship</h2>
        <p>
          Learn how machines learn from data and build intelligent systems 
          with real-world applications.
        </p>
      </div>

      {/* CONTENT */}
      <div className="ml2-container">

        {/* LEFT IMAGE */}
        <div className="ml2-image">
          <img src={aboutImg} alt="Machine Learning Internship" />
        </div>

        {/* RIGHT CONTENT */}
        <div className="ml2-content">
          <p>
            Our Machine Learning Internship is designed to provide hands-on 
            experience in building predictive models and working with real-world datasets. 
            You will explore various machine learning algorithms and understand how 
            to apply them effectively in real scenarios.
          </p>

          <p>
            This internship focuses on practical implementation, ensuring that 
            you gain industry-ready skills through projects, mentorship, and 
            real-time problem solving.
          </p>

          {/* FEATURE POINTS */}
          <ul className="ml2-points">
            <li>✔ Learn Data Preprocessing & Analysis</li>
            <li>✔ Build Machine Learning Models</li>
            <li>✔ Work on Real-Time Projects</li>
            <li>✔ Understand ML Algorithms</li>
          </ul>
        </div>

      </div>
    </section>
  );
};

export default MLint2;