import React, { useEffect, useState } from "react";
import "../Css_files/summer_intern6.css";

const Summer_intern6= () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);
  }, []);

  return (
    <div className={`vi-section ${loaded ? "vi-animate" : ""}`}>
      <div className="vi-header">
        <h2>
          The Solution: <span className="vi-highlight">Virtual Internships</span>
        </h2>
        <p>
          Connecting educators, companies, and interns to create lasting, meaningful impact.
        </p>
      </div>

      <div className="vi-cards">
        <div className="vi-card">
          <h3>Companies</h3>
          <p>
            Access remote, pre-vetted interns to drive growth and strengthen your future talent pipeline.
          </p>
        </div>
        <div className="vi-card">
          <h3>Educators</h3>
          <p>
            Seamlessly embed internships into your curriculum, enhancing student employability and practical skills.
          </p>
        </div>
        <div className="vi-card">
          <h3>Interns</h3>
          <p>
            Launch your career with global experience, valuable skills, and professional connections.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Summer_intern6;
