import React from 'react';
import '../Css_files/Mock_4.css';
import { motion } from 'framer-motion';
import { FaSignInAlt, FaClipboardCheck, FaClipboardList, FaChartLine } from 'react-icons/fa';

const steps = [
  {
    icon: <FaSignInAlt />,
    label: "Register for the Test",
  },
  {
    icon: <FaClipboardCheck />,
    label: "Give Assessment",
  },
  {
    icon: <FaClipboardList />,
    label: "Get Personalised Reports",
  },
  {
    icon: <FaChartLine />,
    label: "Get a Learning Path",
  },
];

const Mock_4 = () => {
  return (
    <motion.div 
      className="process-container"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="process-heading">Get! Set! Upskill!</h2>
      <div className="process-steps">
        {steps.map((step, index) => (
          <div className="step-item" key={index}>
            <div className="icon-wrapper">
              {step.icon}
              {index !== steps.length - 1 && <span className="line" />}
            </div>
            <p className="step-label">{step.label}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default Mock_4;
