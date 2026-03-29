import React from "react";
import "../Css_files/DataSci2.css";
import aboutImg from "../images/datasci2.jpg";

const DataSci2 = () => {
  return (
    <section className="ds-about">

      <div className="ds-about-wrapper">

        <div className="ds-about-header">
          <h5>ABOUT THE COURSE</h5>
          <h2>Master Data Science & Build a <span>Successful Career</span></h2>
          <p>
            Our Data Science course is designed to provide strong foundations in
            data analysis, machine learning, and AI technologies. Learn how to
            work with real-world datasets and build intelligent solutions using
            modern tools used by industry experts.
          </p>
        </div>

        <div className="ds-about-content">

          {/* IMAGE */}
          <div className="ds-about-image">
            <img src={aboutImg} alt="Data Science Training" />
          </div>

          {/* TEXT */}
          <div className="ds-about-text">

            <h3>Why Learn Data Science?</h3>

            <p>
              Data Science helps organizations make smart decisions by analyzing
              large volumes of data. Companies across industries rely on data
              scientists to discover insights, predict trends, and improve
              business performance.
            </p>

            <div className="ds-about-cards">

              <div className="ds-card">
                <h4>Real-Time Projects</h4>
                <p>Gain practical experience with industry-level datasets.</p>
              </div>

              <div className="ds-card">
                <h4>Expert Trainers</h4>
                <p>Learn from professionals with real industry experience.</p>
              </div>

              <div className="ds-card">
                <h4>Practical Learning</h4>
                <p>Hands-on coding sessions and real-world applications.</p>
              </div>

              <div className="ds-card">
                <h4>Career Support</h4>
                <p>Resume preparation and interview guidance included.</p>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default DataSci2;