import React from "react";
import "../Css_files/Artint4.css";

const features = [
  {
    icon: "🤖",
    title: "Industry-Level Curriculum",
    desc: "Carefully designed syllabus aligned with real-world AI applications and industry needs.",
  },
  {
    icon: "📊",
    title: "Real-Time Projects",
    desc: "Gain hands-on experience by working on practical AI and machine learning projects.",
  },
  {
    icon: "👨‍🏫",
    title: "Expert Trainers",
    desc: "Learn from experienced professionals with strong industry and teaching background.",
  },
  {
    icon: "📂",
    title: "Dataset Practice",
    desc: "Work with real datasets to understand real-world problem solving.",
  },
  {
    icon: "💻",
    title: "Flexible Learning",
    desc: "Choose between online, offline, or hybrid learning modes.",
  },
  {
    icon: "🚀",
    title: "Placement Support",
    desc: "Resume building, interview guidance, and job assistance support.",
  },
];

const Artint4 = () => {
  return (
    <section className="ai4-section">
      <div className="ai4-container">

        {/* HEADER */}
        <div className="ai4-header">
          <h2>
            Course <span>Features</span>
          </h2>
          <p>
            Everything you need to become industry-ready in Artificial Intelligence.
          </p>
        </div>

        {/* GRID */}
        <div className="ai4-grid">
          {features.map((item, index) => (
            <div className="ai4-card" key={index}>
              <div className="ai4-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Artint4;