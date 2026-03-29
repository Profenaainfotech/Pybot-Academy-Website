import React from "react";
import "../Css_files/Testimonial1.css";

import img1 from "../images/achievement3.jpeg";
import img2 from "../images/achievement2.jpeg";
import img3 from "../images/achievement3.jpeg";

const Testimonial1 = () => {
  return (
    <section className="achievements-section">

      <h2 className="achievements-heading">
         Our Students Achievements 🏆
      </h2>

      <p className="achievements-subtext">
        Celebrating the success and milestones achieved by our talented students.
      </p>

      {/* 🔥 3 CARD GRID */}
      <div className="achievements-grid">

        <div className="achievement-card">
          <img src={img1} alt="Achievement 1" />
        </div>

        <div className="achievement-card">
          <img src={img2} alt="Achievement 2" />
        </div>

        <div className="achievement-card">
          <img src={img3} alt="Achievement 3" />
        </div>

      </div>

    </section>
  );
};

export default Testimonial1;