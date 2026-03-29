import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from "./Nav";
import Footer from './footer';
import { FaWhatsapp } from 'react-icons/fa';
import {Helmet} from "react-helmet";
import '../Css_files/fullpagehome.css';
//import "../Css_files/Full_dataintern.css";

import Whatwedo from './Whatwedo';
import MLint1 from './MLint1';
import MLint2 from './MLint2';
import MLint3 from './MLint3';
import MLint4 from './MLint4';
import SocialMedia from './SocialMedia';

/* ================= ANIMATION ================= */
const fadeIn = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

/* ================= FORM ================= */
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
    } catch {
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

/* ================= MAIN ================= */
function Full_mlintern() {

  const [showForm, setShowForm] = useState(false);

  /* ✅ AUTO POPUP ON LOAD + REFRESH */
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowForm(true);
    }, 500); // small delay for smooth UX

    return () => clearTimeout(timer);
  }, []);

  const handleCloseForm = () => setShowForm(false);

   <Helmet>
  <title>About Us | PyBot Academy</title>
  
  <meta name="description" content="Join PyBot Academy's Data Science, Machine Learning, AI, and Data Analyst programs. Learn from industry experts and boost your career." />
  <meta name="keywords" content="Data Science Course, Machine Learning Course, Artificial Intelligence Course, Data Analyst Course, Online Learning, PyBot Academy" />
  <meta name="author" content="PyBot Academy" />
  <meta property="og:title" content="Top Data Science & AI Programs | PyBot Academy" />
  <meta property="og:description" content="Advance your career with PyBot Academy’s expert-led courses in Data Science, AI, ML & more. Enroll now!" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://pybotacademy.com/datascience-course" />
  <meta property="og:image" content="https://pybotacademy.com/images/og-banner.png" />
  <link rel="canonical" href="https://pybotacademy.com/datascience-course" />

  {/* Structured Data for SEO (JSON-LD) */}
  <script type="application/ld+json">
    {`
    {
      "@context": "https://schema.org",
      "@type": "EducationalOrganization",
      "name": "PyBot Academy",
      "url": "https://pybotacademy.com",
      "logo": "https://pybotacademy.com/images/logo.png",
      "description": "PyBot Academy provides cutting-edge courses in Data Science, Machine Learning, Artificial Intelligence, and more to help learners launch their tech careers.",
      "sameAs": [
        "https://www.facebook.com/pybotacademy",
        "https://www.instagram.com/pybotacademy",
        "https://www.linkedin.com/company/pybotacademy"
      ]
    }
    `}
  </script>
</Helmet>

  return (
    <>
      {/* ===== BLUR BACKGROUND ===== */}
      <div className={showForm ? "blur-background" : ""}>

        <Navbar /><br /><br />

        <motion.div className="section-space"><MLint1 /></motion.div>
        <motion.div className="section-space"><MLint2 /></motion.div>
        <motion.div className="section-space"><MLint3 /></motion.div>
        <motion.div className="section-space"><Whatwedo /></motion.div>
        <motion.div className="section-space"><MLint4 /></motion.div>

        <Footer />
      </div>

      {/* ===== POPUP ===== */}
      {showForm && <EnrollmentForm onClose={handleCloseForm} />}

      {/* ===== BUTTON ===== */}
      <motion.button
        className="blog-enroll-btn"
        onClick={() => setShowForm(true)}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 100 }}
      >
        Enroll Now
      </motion.button>

      {/* ===== WHATSAPP ===== */}
      <motion.a
        href="https://wa.me/9345794514"
        className="whatsapp-icon"
        target="_blank"
        rel="noopener noreferrer"
      >
        <div className="whatsapp-icon-container">
          <FaWhatsapp size={40} color="white" />
        </div>
      </motion.a>

      <div>
        <SocialMedia />
      </div>

    </>
  );
}

export default Full_mlintern;