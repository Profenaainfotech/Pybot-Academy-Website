import React from "react";
import "../Css_files/Mou2.css";
import img from "../images/robo-man.png";
import { Link } from "react-router-dom";
function Mou2() {
  return (
    <div className="mou2-container">
      <div className="mou2-content">
        <div className="mou2-image-wrapper">
          <img
            src={img}
            alt="Support Person"
            className="mou2-image"
          />
        </div>
        <div className="mou2-text-wrapper">
          <h2>Need help setting up? We’re here to help</h2>
          <p>
            We’re available by email, phone, or over a Zoom call to support you
            whenever you need it.
          </p>
         <Link to="/contact"> <button className="mou2-button">Reach out to us!</button>  </Link>
        </div>
      </div>
    </div>
  );
}

export default Mou2;