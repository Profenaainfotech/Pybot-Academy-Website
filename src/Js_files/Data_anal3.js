import React from "react";
import "../Css_files/Data_anal3.css";
import { Link } from "react-router-dom";

const Data_anal3 = () => {
  return (
    <div className="banner-container">
      <h2 className="banner-text">ARE YOU LOOKING TO UPSKILL YOUR TEAM ?</h2>
    <Link to="/contact"> <button className="banner-button">Enquire Now</button> </Link>
    </div>
  );
};

export default Data_anal3;