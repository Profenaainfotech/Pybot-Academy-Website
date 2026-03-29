import React from "react";
import "../Css_files/DataAna2.css";
import aboutImg from "../images/dataana2.jpg";

const DataAna2 = () => {
  return (
    <section className="da-about">

      <div className="da-about-container">

        {/* LEFT SIDE */}
        <div className="da-about-left">

          <span className="da-tag">About Course</span>

          <h2>
            What is Data Analytics?
          </h2>

          <p>
            Data Analytics is the process of collecting, cleaning, and analyzing
            data to discover meaningful insights and support business decisions.
            In today’s digital world, organizations rely heavily on data to
            improve performance and predict future trends.
          </p>

          <p>
            This course helps you master tools like Excel, SQL, Power BI, and
            Python while working on real-world datasets and business scenarios.
          </p>

          <div className="da-about-points">
            <div>✔ Learn from Basics to Advanced</div>
            <div>✔ Work on Real-Time Projects</div>
            <div>✔ Business-Oriented Learning</div>
            <div>✔ Hands-on Dashboard Creation</div>
          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="da-about-right">

          <div className="da-img-box">
            <img src={aboutImg} alt="Data Analytics" />
          </div>

          <div className="da-floating-card card1">
            📊 Data Visualization
          </div>

          <div className="da-floating-card card2">
            📈 Business Insights
          </div>

          <div className="da-floating-card card3">
            🧠 Decision Making
          </div>

        </div>

      </div>

    </section>
  );
};

export default DataAna2;