import React from "react";
import "../Css_files/MachineL4.css";

const features = [
  {
    icon: "🎯",
    title: "Industry-Focused Curriculum",
    desc: "Designed based on current industry demands and real-world applications."
  },
  {
    icon: "💻",
    title: "Hands-on Projects",
    desc: "Work on real-time machine learning projects to build strong practical skills."
  },
  {
    icon: "👨‍🏫",
    title: "Expert Trainers",
    desc: "Learn from experienced professionals with deep industry knowledge."
  },
  {
    icon: "📊",
    title: "Real Data Practice",
    desc: "Practice using real datasets to understand real-world scenarios."
  },
  {
    icon: "🕒",
    title: "Flexible Learning",
    desc: "Choose from online, offline, or hybrid learning modes."
  },
  {
    icon: "🚀",
    title: "Placement Support",
    desc: "Get career guidance, resume building, and interview preparation."
  }
];

const MachineL4 = () => {
  return (
    <section className="ml4-features">
      <div className="ml4-container">

        {/* HEADER */}
        <div className="ml4-header">
          <h2>
            Course <span>Features</span>
          </h2>
          <p>
            Everything you need to master machine learning and build a successful career.
          </p>
        </div>

        {/* FEATURES GRID */}
        <div className="ml4-grid">
          {features.map((item, index) => (
            <div className="ml4-card" key={index}>
              <div className="ml4-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default MachineL4;