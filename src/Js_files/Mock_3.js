import React from 'react';
import { motion } from 'framer-motion';
import '../Css_files/Mock_3.css';
import image from '../images/mock_interview2.jpg'; 
import { Link } from 'react-router-dom';

const Mock_3 = () => {
  return (
    <motion.div 
      className="mock3-wrapper"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
    >
      <div className="mock3-content">
        <h1 className="mock3-heading">What is the mock interview?</h1>
        <p className="mock3-description">
        A mock interview is a simulated job interview that helps you prepare for the real thing. It can help you improve your communication skills, build confidence, and reduce anxiety. 
        </p>
        <div className="mock3-buttons">
   <Link to="/contact"><button className="mock3-btn">Join Us</button>  </Link>
        </div>
      </div>
      <div className="mock3-image-container">
        <img src={image} alt="Interview illustration" className="mock3-image" />
      </div>
    </motion.div>
  );
};

export default Mock_3;
