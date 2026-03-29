import React from "react";
import "../Css_files/heading.css";

const Heading = () => {
  return (
    <section className="services-container">
      <h3 className="explore-text">EXPLORE OUR</h3>
      <h2 className="main-heading">
        Best <span className="highlight">Services</span>
      </h2>
      <p className="description">
        Our team will help you transform your ideas into reality. We've been helping
        clients develop their businesses through various services.
      </p>
    </section>
  );
};

export default Heading;
