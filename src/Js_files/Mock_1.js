import React, { useState } from "react";
import { motion } from "framer-motion";
import "../Css_files/Mock_1.css";

const EnrollmentForm = ({ onClose }) => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    
    setResult("Form Submitted Successfully");

    const formData = new FormData(event.target);
    formData.append("access_key", "d15612b3-bf3d-4658-a3bd-ee397d9d59da");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        event.target.reset();
      } else {
        console.log("Error", data);
        setResult(data.message);
      }
    } catch (error) {
      console.log("Network Error", error);
      setResult("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="mock-overlay">
      <div className="mock-form-container">
        <button className="mock-close-btn" onClick={onClose}>✕</button>
        <h2 className="mock-form-title">Enroll now</h2>
        {result ? (
          <p>{result}</p>
        ) : (
          <form onSubmit={onSubmit}>
            <input
              type="text"
              name="first_name"
              placeholder="First Name"
              className="mock-form-input"
              required
            />
            <input
              type="text"
              name="last_name"
              placeholder="Last Name"
              className="mock-form-input"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              className="mock-form-input"
              required
            />
            <input
              type="tel"
              name="number"
              placeholder="Phone Number"
              className="mock-form-input"
              required
            />
            <select name="program" className="mock-form-input" required>
              <option value="">Select a Program</option>
              <option>Artificial Intelligence</option>
              <option>Machine Learning</option>
              <option>Data Science</option>
              <option>Data Analyst</option>
            </select>
            <textarea
              name="message"
              placeholder="Additional Message"
              className="mock-form-input mock-textarea-large"
              required
            ></textarea>
            <button type="submit" className="mock-submit-btn">
              Join Us
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

const Mock_1 = () => {
  const [showForm, setShowForm] = useState(false);

  return (
    <motion.div
      className="mock-container"
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <h1 className="mock-title">
        Mock Interview: Amp up your Interview Preparation
      </h1>
      <p className="mock-description">
        Practise Mock Interviews Online for Free & Unlock your Dream Software Career
      </p>
      <div className="mock-enroll-wrapper">
        <button className="mock-enroll-btn" onClick={() => setShowForm(true)}>
          Enroll Now
        </button>
      </div>
      {showForm && <EnrollmentForm onClose={() => setShowForm(false)} />}
    </motion.div>
  );
};

export default Mock_1;
