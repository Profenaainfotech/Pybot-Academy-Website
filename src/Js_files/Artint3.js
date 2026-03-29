import React from "react";
import "../Css_files/Artint3.css";

const categories = [
  {
    title: "Programming",
    tools: ["Python", "R", "Java"]
  },
  {
    title: "Libraries",
    tools: ["NumPy", "Pandas", "Scikit-learn"]
  },
  {
    title: "AI Frameworks",
    tools: ["TensorFlow", "Keras", "PyTorch"]
  },
  {
    title: "Data Visualization",
    tools: ["Matplotlib", "Seaborn", "Plotly"]
  },
  {
    title: "Development Tools",
    tools: ["Jupyter Notebook", "Google Colab", "VS Code"]
  }
];

const Artint3 = () => {
  return (
    <section className="ai3-section">
      <div className="ai3-container">

        {/* HEADER */}
        <div className="ai3-header">
          <h2>
            Tools & <span>Technologies</span>
          </h2>
          <p>
            Master industry-standard tools and technologies used in Artificial Intelligence development.
          </p>
        </div>

        {/* LIST */}
        <div className="ai3-list">
          {categories.map((item, index) => (
            <div className="ai3-row" key={index}>

              <div className="ai3-title">
                <h4>{item.title}</h4>
              </div>

              <div className="ai3-tools">
                {item.tools.map((tool, i) => (
                  <span className="ai3-badge" key={i}>
                    {tool}
                  </span>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Artint3;