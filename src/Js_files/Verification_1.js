import React from "react";
import { motion } from "framer-motion";
import "../Css_files/verification_1.css";

const Verification_1 = () => {
  return (
    <div className="verification-container">

      
      <motion.h1 
        className="verification-title"
        initial={{ opacity: 0, y: -20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.8 }}
      >
        Certificate Verification Corporates
      </motion.h1>

      <motion.div 
        className="verification-status"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        Verified <span className="checkmark">✔️</span>
      </motion.div>

      <motion.div 
        className="verification-table-wrapper"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
      >
        <table className="verification-table">
          <thead>
            <tr className="verfication-head">
              <th>BUSINESS NAME</th>
              <th>STANDARD & SCOPE</th>
              <th>EFFECTIVENESS</th>
              <th>STATUS</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>PYbot Ai & Data Science Academy </td>
              <td>U85307TZ2023PTC028037<br/>Providing  Training Services</td>
              <td>100%</td>
              <td>Certified</td>
            </tr>
          </tbody>
        </table>
      </motion.div>
    </div>
  );
};

export default Verification_1;
