import React, { useEffect, useState } from "react";
import "../Css_files/summer_intern7.css";

const Summer_intern7 = () => {
  const [animate, setAnimate] = useState(false);
  const [internships, setInternships] = useState(0);
  const [countries, setCountries] = useState(0);
  const [satisfaction, setSatisfaction] = useState(0);
  const [hired, setHired] = useState(0);

  useEffect(() => {
    setTimeout(() => setAnimate(true), 100);
  }, []);

  useEffect(() => {
    if (animate) {
      const animateValue = (start, end, setter, duration = 1500) => {
        const range = end - start;
        const increment = range / (duration / 30);
        let current = start;
        const interval = setInterval(() => {
          current += increment;
          if (current >= end) {
            current = end;
            clearInterval(interval);
          }
          setter(Math.floor(current));
        }, 30);
      };

      animateValue(0, 250000, setInternships);
      animateValue(0, 80, setCountries);
      animateValue(0, 95, setSatisfaction);
      animateValue(0, 33, setHired);
    }
  }, [animate]);

  return (
    <section className={`impact-section ${animate ? "impact-animate" : ""}`}>
      <h2 className="impact-heading">
        Proven Results: <span className="impact-highlight">Global Impact</span>
      </h2>

      <div className="impact-stats-container">
        <div className="impact-stat-box">
          <h3 className="impact-color-teal">
            {internships >= 250000 ? "250k+" : `${Math.floor(internships / 1000)}k+`}
          </h3>
          <h4 className="impact-subtitle">Global Internships</h4>
          <p className="impact-description">Available now and growing</p>
        </div>
        <div className="impact-stat-box">
          <h3 className="impact-color-purple">{countries}+</h3>
          <h4 className="impact-subtitle">Countries</h4>
          <p className="impact-description">Offering real world experience</p>
        </div>
        <div className="impact-stat-box">
          <h3 className="impact-color-red">{satisfaction}%</h3>
          <h4 className="impact-subtitle">Intern Satisfaction</h4>
          <p className="impact-description">Developing essential career skills</p>
        </div>
        <div className="impact-stat-box">
          <h3 className="impact-color-yellow">
            {hired >= 33 ? "1 in 3" : `1 in ${Math.ceil(100 / hired)}`}
          </h3>
          <h4 className="impact-subtitle">Interns Hired</h4>
          <p className="impact-description">Post-program completion</p>
        </div>
      </div>
    </section>
  );
};

export default Summer_intern7;
