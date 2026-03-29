import React from "react";
import "../Css_files/DataAna5.css";

import online from "../images/online.jpg";
import offline from "../images/offline.jpg";
import hybrid from "../images/hybrid.jpg";

const DataAna5 = () => {

  const modes = [
    {
      img: online,
      title: "Online Learning",
      desc: "Attend live classes from anywhere with recorded sessions and flexible schedules."
    },
    {
      img: offline,
      title: "Classroom Training",
      desc: "Learn directly from trainers with face-to-face interaction at our center."
    },
    {
      img: hybrid,
      title: "Hybrid Mode",
      desc: "Combine online and offline learning for maximum flexibility and convenience.",
      highlight: true
    }
  ];

  return (
    <section className="da-modes-new">

      <div className="da-modes-container">

        {/* HEADER */}
        <div className="da-modes-header">
          <h2>Flexible Learning Modes</h2>
          <p>Choose your preferred way of learning based on your comfort.</p>
        </div>

        {/* GRID */}
        <div className="da-modes-grid">

          {modes.map((mode, index) => (
            <div key={index} className="da-mode-card">

              {/* IMAGE */}
              <div className="da-mode-img">
                <img src={mode.img} alt={mode.title} />
                {mode.highlight && <span className="da-badge">Most Popular</span>}
              </div>

              {/* CONTENT */}
              <div className="da-mode-content">
                <h3>{mode.title}</h3>
                <p>{mode.desc}</p>
              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default DataAna5;