import React from 'react';
import { motion } from 'framer-motion';
import "../Css_files/Mock_2.css";

const data = [
  {
    title: 'Work on Real World Problems',
    description: 'Practise Interview Questions from top tech companies & take your preparation to the next level',
    icon: '📘'
  },
  {
    title: 'Get Instant Feedback',
    description: 'Analyse your performance with personalised feedback that will help evaluate your strength and weaknesses',
    icon: '🎯'
  },
  {
    title: 'Overcome Your Shortcomings',
    description: 'Stay on track always as we will help you highlight your pain points & prepare you for the real-world',
    icon: '📈'
  },
  {
    title: 'Structured Learning Path',
    description: 'Prepare with a structured, comprehensive & guided approach towards learning and expertise from the industry',
    icon: '🌀'
  },
];

const Mock_2= () => {
  return (
    <div className="mock-help-wrapper">
      <motion.h2
        className="mock-help-heading"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        How will this Mock Assessment Help Me?
      </motion.h2>
      <div className="mock-help-cards">
        {data.map((item, index) => (
          <motion.div
            key={index}
            className="mock-help-card"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 * index }}
          >
            <div className="mock-help-icon-circle">
              <span className="mock-help-icon">{item.icon}</span>
            </div>
            <div className="mock-help-title">{item.title}</div>
            <div className="mock-help-description">{item.description}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Mock_2;