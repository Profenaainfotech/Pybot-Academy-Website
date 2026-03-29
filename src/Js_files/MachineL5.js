import React from "react";
import "../Css_files/MachineL5.css";

const modes = [
  {
    icon: "💻",
    title: "Online Learning",
    desc: "Attend live classes from anywhere with recorded sessions for revision and flexible learning.",
  },
  {
    icon: "🏫",
    title: "Classroom Training",
    desc: "Learn directly from trainers in a structured environment with hands-on guidance.",
  },
  {
    icon: "🔄",
    title: "Hybrid Mode",
    desc: "Combine online and offline learning for maximum flexibility and better understanding.",
  },
];

const MachineL5 = () => {
  return (
    <section className="ml5-section">
      <div className="ml5-container">

        {/* HEADER */}
        <div className="ml5-header">
          <h2>
            Flexible <span>Learning Modes</span>
          </h2>
          <p>
            Choose the learning style that fits your schedule and comfort.
          </p>
        </div>

        {/* MODES */}
        <div className="ml5-modes">
          {modes.map((mode, index) => (
            <div className="ml5-card" key={index}>
              <div className="ml5-icon">{mode.icon}</div>

              <div className="ml5-content">
                <h3>{mode.title}</h3>
                <p>{mode.desc}</p>
              </div>

              <div className="ml5-arrow">→</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default MachineL5;