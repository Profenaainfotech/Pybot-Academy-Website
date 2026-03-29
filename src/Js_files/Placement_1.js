import React from "react";
import { motion } from "framer-motion";
import "../Css_files/Placement_1.css";
import placementImage from "../images/pybot-4";
import { Link } from "react-router-dom";


const PlacementPage = () => {
    return (
      <div className="placement-container">
        <main className="placement-main">
          <motion.div 
            className="placement-text-section"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <h5 className="placement-tag">PLACEMENT PORTAL</h5>
            <h1 className="placement-title">Comprehensive and effective Placement Portal</h1>
            <p className="placement-description">
              Where the appropriate set of opportunities meet the best collection of skills.
            </p>
    <Link to="/contact"> <button className="placement-button">Contact Us</button> </Link>
          </motion.div>
  
          <motion.div 
            className="placement-image-section"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <img src={placementImage} alt="Placement" className="placement-image" />
          </motion.div>
        </main>
      </div>
    );
  };
  
  export default PlacementPage;
  