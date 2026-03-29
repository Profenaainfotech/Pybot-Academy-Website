import React from "react";
import "../Css_files/DataSci3.css";

import python from "../images/pythontool.jpg";
import pandas from "../images/pandastool.jpg";
import numpy from "../images/numpytool.jpg";
import matplotlib from "../images/matpotlibtool.jpg";
import powerbi from "../images/powerbitool.jpg";
import tableau from "../images/tableautool.jpg";
import tensorflow from "../images/tensorflowtool.jpg";
import jupyter from "../images/jupytertool.jpg";

const DataSci3 = () => {

  const tools = [
    { img: python, name: "Python" },
    { img: pandas, name: "Pandas" },
    { img: numpy, name: "NumPy" },
    { img: matplotlib, name: "Matplotlib" },
    { img: powerbi, name: "Power BI" },
    { img: tableau, name: "Tableau" },
    { img: tensorflow, name: "TensorFlow" },
    { img: jupyter, name: "Jupyter Notebook" },
  ];

  return (
    <section className="ds-tools-section">

      <div className="ds-tools-wrapper">

        {/* SECTION HEADER */}
        <div className="ds-tools-header">
          <h2><span>Tools</span> & Technologies</h2>
          <p>
            Learn the most powerful tools used by professional data scientists
            to analyze, visualize, and build intelligent machine learning models.
          </p>
        </div>

        {/* TOOLS GRID */}
        <div className="ds-tools-grid">

          {tools.map((tool, index) => (
            <div key={index} className="ds-tool-card">

              <div className="ds-tool-icon">
                <img src={tool.img} alt={tool.name} />
              </div>

              <h4>{tool.name}</h4>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default DataSci3;