import React, { useEffect, useState } from "react";
import "../Css_files/sucess.css";
import image from "../images/Sucess-img"; 

const SuccessStats = () => {
  const [stats, setStats] = useState({
    projects: 0,
    customers: 0,
    issues: 0,
    awards: 0,
  });

  useEffect(() => {
    const targets = { projects: 50, customers: 60, issues: 10000, awards: 18 };
    const speed = 30; 

    const interval = setInterval(() => {
      setStats((prev) => {
        const newStats = {
          projects: prev.projects < targets.projects ? prev.projects + 1 : targets.projects,
          customers: prev.customers < targets.customers ? prev.customers + 200 : targets.customers,
          issues: prev.issues < targets.issues ? prev.issues + 500 : targets.issues,
          awards: prev.awards < targets.awards ? prev.awards + 1 : targets.awards,
        };

        if (
          newStats.projects === targets.projects &&
          newStats.customers === targets.customers &&
          newStats.issues === targets.issues &&
          newStats.awards === targets.awards
        ) {
          clearInterval(interval);
        }

        return newStats;
      });
    }, speed);

    return () => clearInterval(interval); 
  }, []);

  return (
    <div className="success-container">
      <h1 className="main-title" style={{ textShadow: "2px 2px 8px rgba(0,0,0,0.3)", padding: "10px" }}>
        <span className="highlight-1">OUR SUCCESS</span>
      </h1>
      <div className="content-wrapper">
        <div className="image-container">
          <img src={image} alt="Success" />
        </div>
        <div className="content-container">
          <h2 className="subtitle">We have a <span className="emphasize">proven track record</span> of success.</h2>
          <div className="stats-grid">
            <div className="stat-box" style={{ boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)", borderRadius: "10px", padding: "15px" }}>
              <h1 className="animate-number">{stats.projects}</h1>
              <p>Finished Projects</p>
            </div>
            <div className="stat-box" style={{ boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)", borderRadius: "10px", padding: "15px" }}>
              <h1 className="animate-number">{stats.customers.toLocaleString()}+</h1>
              <p>Happy Customers</p>
            </div>
            <div className="stat-box" style={{ boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)", borderRadius: "10px", padding: "15px" }}>
              <h1 className="animate-number">{stats.issues.toLocaleString()}+</h1>
              <p>Issues Solved</p>
            </div>
            <div className="stat-box" style={{ boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)", borderRadius: "10px", padding: "15px" }}>
              <h1 className="animate-number">{stats.awards}</h1>
              <p>Awards</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessStats;
