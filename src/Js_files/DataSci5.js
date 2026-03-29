import React from "react";
import "../Css_files/DataSci5.css";

import online from "../images/online.jpg";
import offline from "../images/offline.jpg";
import hybrid from "../images/hybrid.jpg";

const DataSci5 = () => {

  const modes = [
    {
      img: online,
      title: "Online Classes",
      desc: "Attend live instructor-led sessions from anywhere with recorded classes, assignments, and real-time doubt clarification."
    },
    {
      img: offline,
      title: "Offline Classroom Training",
      desc: "Learn directly from trainers in a classroom environment with practical lab sessions and hands-on guidance."
    },
    {
      img: hybrid,
      title: "Hybrid Learning Mode",
      desc: "A flexible combination of online and offline classes that allows you to learn at your convenience."
    }
  ];

  return (
    <section className="ds-learning-section">

      <div className="ds-learning-wrapper">

        {/* TITLE */}
        <div className="ds-learning-header">
          <h2>Flexible Learning Modes</h2>
          <p>
            We offer multiple learning options to help students choose the
            training style that best fits their schedule and learning needs.
          </p>
        </div>

        {/* MODES GRID */}
        <div className="ds-learning-grid">

          {modes.map((mode, index) => (
            <div key={index} className="ds-learning-card">

              <div className="ds-learning-img">
                <img src={mode.img} alt={mode.title} />
              </div>

              <div className="ds-learning-content">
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

export default DataSci5;