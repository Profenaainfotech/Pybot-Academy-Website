import React from "react";
import "../Css_files/MachineL3.css";

const tools = [
  { name: "Python", icon: "🐍" },
  { name: "NumPy", icon: "🔢" },
  { name: "Pandas", icon: "📊" },
  { name: "Matplotlib", icon: "📈" },
  { name: "Scikit-learn", icon: "🤖" },
  { name: "TensorFlow", icon: "🧠" },
  { name: "Keras", icon: "⚙️" },
  { name: "Jupyter Notebook", icon: "📓" },
];

const MachineL3 = () => {
  return (
    <section className="ml3-tools">
      <div className="ml3-container">

        {/* HEADING */}
        <div className="ml3-header">
          <h2>
            Tools & <span>Technologies</span>
          </h2>
          <p>
            Learn and work with industry-standard tools used by data scientists 
            and machine learning engineers worldwide.
          </p>
        </div>

        {/* GRID */}
        <div className="ml3-grid">
          {tools.map((tool, index) => (
            <div className="ml3-card" key={index}>
              <div className="ml3-icon">{tool.icon}</div>
              <h4>{tool.name}</h4>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default MachineL3;