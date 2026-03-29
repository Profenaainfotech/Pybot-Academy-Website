import React from "react";
import "../Css_files/Dataskill.css";
import { Link } from "react-router-dom";

const Dataskill = () => {
  return (
    <div className="dataskill-container">

      <h2 className="dataskill-text">
       ARE YOU LOOKING TO UPSKILL YOUR TEAM ?
      </h2>

      <p className="dataskill-subtext">
        Join our programs and gain hands-on experience with real-world tools,
        projects, and expert guidance to boost your career.
      </p>

      <Link to="/contact">
        <button className="dataskill-button">CONTACT US</button>
      </Link>

    </div>
  );
};

export default Dataskill;
