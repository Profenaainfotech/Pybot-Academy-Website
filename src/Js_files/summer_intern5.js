import React, { useEffect, useState } from "react";
import "../Css_files/Summer_intern5.css";

const Summer_intern5 = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 100); 
  }, []);

  return (
    <div className={`fw-container ${visible ? "fw-show" : ""}`}>
      <div className="fw-background-shapes">
        <div className="fw-shape fw-left-shape" />
        <div className="fw-shape fw-right-shape" />
      </div>
      <div className="fw-text-content">
        <h1 className="fw-heading">The Future of Work is Changing.<br />Are You Ready?</h1>
        <p className="fw-paragraph">
          As AI technology reshapes industries, work-based learning is more essential than ever.
          Real-world experience not only empowers learners but also equips employers with fresh
          talent ready to drive innovation.
        </p>
      </div>
    </div>
  );
};

export default Summer_intern5;
