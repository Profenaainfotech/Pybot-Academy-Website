import React from "react";
import "../Css_files/summer_intern4.css";
import bannerImage from "../images/pybot-robo-background"; 
import { Link } from "react-router-dom";

const Summer_intern4 = () => {
  return (
    <div className="inno-container">
    <div className="inno-img-area">
      <img src={bannerImage} alt="People working together" className="inno-img" />
    </div>
    <div className="inno-text-area">
      <h1 className="inno-heading">Greater futures through innovation</h1>
      <p className="inno-subheading">
        Watching the world of next-tech unfold? It's time to be part of it.
      </p>
    <Link to="/contact">  <button className="inno-btn">Join us</button> </Link>
    </div>
  </div>
  
  );
};

export default Summer_intern4;
