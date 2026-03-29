import React from "react";
import "../Css_files/DataInt2.css";
import aboutImg from "../images/datasci5.jpg";

const DataInt2 = () => {
  return (
    <section className="ds2-section">
      <div className="ds2-container">

        {/* IMAGE SIDE */}
        <div className="ds2-image-box">
          <img src={aboutImg} alt="Data Science Internship" />
          <div className="ds2-badge">Real-Time Learning</div>
        </div>

        {/* CONTENT CARD */}
        <div className="ds2-content-card">

          <h2>About Data Science Internship</h2>

          <p>
            This internship is designed to transform students into industry-ready
            professionals by providing hands-on experience in data analysis,
            visualization, and machine learning using real-world datasets.
          </p>

          <h3>What You Will Learn</h3>

          <div className="ds2-grid">

            <div className="ds2-item">
              <span>📊</span>
              <p>Data Analysis using Python</p>
            </div>

            <div className="ds2-item">
              <span>📈</span>
              <p>Data Visualization Techniques</p>
            </div>

            <div className="ds2-item">
              <span>🧠</span>
              <p>Machine Learning Basics</p>
            </div>

            <div className="ds2-item">
              <span>📂</span>
              <p>Working with Real Datasets</p>
            </div>

            <div className="ds2-item">
              <span>⚙️</span>
              <p>Pandas & NumPy Tools</p>
            </div>

            <div className="ds2-item">
              <span>🚀</span>
              <p>Live Projects & Case Studies</p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default DataInt2;