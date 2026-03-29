import React, { useState } from "react";
import "../Css_files/Artint5.css";

const modes = [
  {
    title: "Online Learning",
    desc: "Attend live sessions and access recorded classes from anywhere with complete flexibility.",
  },
  {
    title: "Offline Learning",
    desc: "Classroom-based training with direct interaction, hands-on support, and structured learning.",
  },
  {
    title: "Hybrid Mode",
    desc: "Combination of online and offline learning to balance flexibility and practical exposure.",
  },
];

const Artint5 = () => {
  const [active, setActive] = useState(0);

  return (
    <section className="ai5-section">
      <div className="ai5-container">

        {/* HEADER */}
        <div className="ai5-header">
          <h2>
            Flexible <span>Learning Modes</span>
          </h2>
          <p>
            Choose the learning style that fits your schedule and comfort.
          </p>
        </div>

        {/* TABS */}
        <div className="ai5-tabs">
          {modes.map((mode, index) => (
            <button
              key={index}
              className={`ai5-tab ${active === index ? "active" : ""}`}
              onClick={() => setActive(index)}
            >
              {mode.title}
            </button>
          ))}
        </div>

        {/* CONTENT */}
        <div className="ai5-content">
          <p>{modes[active].desc}</p>
        </div>

      </div>
    </section>
  );
};

export default Artint5;