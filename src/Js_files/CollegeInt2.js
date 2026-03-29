import React from "react";
import "../Css_files/CollegeInt2.css";
import img1 from "../images/intern1.jpg";
import img2 from "../images/intern2.jpg";
import img3 from "../images/intern3.jpg";

const CollegeInt2 = () => {
  return (
    <section className="why-section">
      <div className="why-container">
        
        {/* HEADER */}
        <div className="why-header">
          <h2>Why College Internships Are Important</h2>
          <p>
            Internships help students bridge the gap between academic learning and real-world industry experience.
          </p>
        </div>

        {/* GRID */}
        <div className="why-grid">

          {/* CARD 1 */}
          <div className="why-card">
            <img src={img1} alt="Real Experience" />
            <div className="why-content">
              <h3>Real-World Experience</h3>
              <p>
                Work on live projects and understand how industries operate beyond classroom learning.
              </p>
            </div>
          </div>

          {/* CARD 2 */}
          <div className="why-card">
            <img src={img2} alt="Skill Development" />
            <div className="why-content">
              <h3>Skill Development</h3>
              <p>
                Improve technical and soft skills that are essential for career growth and job readiness.
              </p>
            </div>
          </div>

          {/* CARD 3 */}
          <div className="why-card">
            <img src={img3} alt="Career Opportunities" />
            <div className="why-content">
              <h3>Better Career Opportunities</h3>
              <p>
                Internships increase your chances of getting placed in top companies with confidence.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CollegeInt2;