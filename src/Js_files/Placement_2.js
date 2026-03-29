import React from "react";
import "../Css_files/Placement_2.css";
import { motion } from "framer-motion";
import CareerImage from "../images/pybot-5";

function Placement_2() {
  return (
    <div className="career-intro-container">
      <motion.div
        className="career-intro-left"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <img src={CareerImage} alt="Career Office" className="career-intro-img" />
      </motion.div>

      <motion.div
        className="career-intro-right"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <h2 className="career-intro-title" style={{color:"black"}}>Why Choose Pybot Placements?</h2>
        <p className="career-intro-description">
        We have a proven track record of successful placements, with a significant percentage of our students securing rewarding jobs in their chosen fields.
        Our dedicated placement cell works closely with students and employers, providing personalized support and guidance.

             </p>
      </motion.div>
    </div>
  );
}

export default Placement_2;
