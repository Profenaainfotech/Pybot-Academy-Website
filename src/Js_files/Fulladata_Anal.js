import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
//import "../Css_files/FullData_anal.css";
import "../Css_files/fullpagehome.css";
import Navbar from "./Nav";
import Data_anal3 from './Data_anal3';
import Data_anal4 from './Data_anal4';
import Footer from './footer';
import { FaWhatsapp } from 'react-icons/fa';
import DataAna1 from './DataAna1';
import DataAna2 from './DataAna2';
import DataAna3 from './DataAna3';
import DataAna4 from './DataAna4';
import DataAna5 from './DataAna5';
import SocialMedia from './SocialMedia';
import Dataskill from './Dataskill';

const fadeIn = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

/* ================= FORM COMPONENT ================= */
const EnrollmentForm = ({ onClose, onSubmitSuccess }) => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Submitting...");

    const formData = new FormData(event.target);
    formData.append("access_key", "YOUR_ACCESS_KEY");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        event.target.reset();
        setResult("Form Submitted Successfully!");
        onSubmitSuccess();
      } else {
        setResult(data.message);
      }
    } catch (error) {
      setResult("Something went wrong");
    }
  };

  return (
    <>
    <div className="enroll-overlay">
      <div className="enroll-form-container">
        <button className="enroll-close-btn" onClick={onClose}>✕</button>
        <h2 className="enroll-form-title">Enroll now</h2>
        <form onSubmit={onSubmit}>
          <input type="text" placeholder="First Name" className="enroll-form-input" name="first_name" required />
          <input type="text" placeholder="Last Name" className="enroll-form-input" name="last_name" required />
          <input type="email" placeholder="Email" className="enroll-form-input" name="email" required />
          <input type="tel" placeholder="Phone Number" className="enroll-form-input" name="number" required />
          <select className="enroll-form-input" name="program" required>
            <option>Select a Program</option>
            <option>Data Science</option>
            <option>Machine Learning</option>
            <option>Data Analyst</option>
            <option>Artificial Intelligence</option>
          </select>
          <textarea placeholder="Additional Message" className="enroll-form-input enroll-textarea-large" name="message" required></textarea>
          <button className="enroll-submit-btn" name="button" required>Join Us</button>
          <p>{result}</p>
        </form>
      </div>
    </div>
    </>
  );
};

/* ================= MAIN COMPONENT ================= */
function Fulladata_Anal() {

  const [showForm, setShowForm] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  /* ✅ ALWAYS OPEN POPUP */
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowForm(true);
    }, 500); // small delay (optional)

    return () => clearTimeout(timer);
  }, []);

  const handleOpenForm = () => setShowForm(true);
  

  const handleCloseForm = () => {
    setShowForm(false);
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setShowSuccessMessage(true);
  };

  return (
    <>
      {/* ===== BLUR WRAPPER ===== */}
      <div className={showForm ? "blur-background" : ""}>
        
        <Navbar /><br /><br />

        <motion.div className="component-spacing" variants={fadeIn} initial="hidden" whileInView="visible">
          <DataAna1 />
        </motion.div>

        <motion.div className="component-spacing">
          <DataAna2 />
        </motion.div>

        <motion.div className="component-spacing">
          <DataAna3 />
        </motion.div>

        <motion.div className="component-spacing">
          <DataAna4 />
        </motion.div>

        <motion.div className="component-spacing">
          <Dataskill />
        </motion.div>

        <motion.div className="component-spacing">
          <DataAna5 />
        </motion.div>

        {/*<motion.div className="component-spacing">
          <Data_anal3 />
        </motion.div>

        <motion.div className="component-spacing">
          <Data_anal4 />
        </motion.div>*/}

        <Footer />

      </div>

      {/* ===== POPUP ===== */}
      {showForm && (
        <EnrollmentForm 
          onClose={handleCloseForm} 
          onSubmitSuccess={handleFormSuccess} 
        />
      )}

      {/* ===== SUCCESS MESSAGE ===== */}
      {showSuccessMessage && (
        <div className="success-message-top">
          Form Submitted Successfully!
          <button onClick={() => setShowSuccessMessage(false)}>✕</button>
        </div>
      )}

      {/* ===== FLOAT BUTTON ===== */}
      <motion.button className="blog-enroll-btn" onClick={handleOpenForm}>
              Enroll Now
            </motion.button>

      {/* ===== WHATSAPP ===== */}
      <a
        href="https://wa.me/9345794514"
        className="whatsapp-icon"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaWhatsapp size={28} color="white" />
      </a>

      <div>
        <SocialMedia />
      </div>
    </>
  );
}

export default Fulladata_Anal;