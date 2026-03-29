import React, { useState, useEffect } from "react";
import "../Css_files/fullpagehome.css";
import { motion } from "framer-motion";
import Navbar from "./Nav";
import Footer from "./footer";
import { FaWhatsapp } from "react-icons/fa";
import {Helmet} from "react-helmet";
import AI_Internship1 from "./AI_intern1";
import AI_Internship2 from "./AI_intern2";
import AI_Internship3 from "./AI_intern3";
import Whatwedo from "./Whatwedo";
import AI_FAQ1 from "./AI_Faq";
import SocialMedia from "./SocialMedia";


// ✅ FORM COMPONENT (SAME AS DATASCIENCE)
const EnrollmentForm = ({ onClose, onSubmitSuccess }) => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Submitting...");

    const formData = new FormData(event.target);
    formData.append("access_key", "YOUR_ACCESS_KEY"); // 🔑 replace

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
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
      setResult("Something went wrong.");
    }
  };

  return (
    <div className="enroll-overlay">
      <div className="enroll-form-container">
        <button className="enroll-close-btn" onClick={onClose}>✕</button>

        <h2 className="enroll-form-title">Enroll now</h2>

        <form onSubmit={onSubmit}>
          <input type="text" name="first_name" placeholder="First Name" className="enroll-form-input" required />
          <input type="text" name="last_name" placeholder="Last Name" className="enroll-form-input" required />
          <input type="email" name="email" placeholder="Email" className="enroll-form-input" required />
          <input type="tel" name="number" placeholder="Phone Number" className="enroll-form-input" required />

          <select name="program" className="enroll-form-input" required>
            <option>Select Program</option>
            <option>AI Internship</option>
            <option>Machine Learning</option>
            <option>Data Science</option>
            <option>Web Development</option>
          </select>

          <textarea name="message" placeholder="Message" className="enroll-form-input enroll-textarea-large" required />

          <button className="enroll-submit-btn">Join Us</button>

          <p>{result}</p>
        </form>
      </div>
    </div>
  );
};


// ✅ MAIN COMPONENT
function Full_AI_Intern() {
  const [showForm, setShowForm] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  // ✅ AUTO OPEN (SAME AS DATASCIENCE)
  useEffect(() => {
    setShowForm(true);
  }, []);

  const handleOpenForm = () => setShowForm(true);
  const handleCloseForm = () => setShowForm(false);

  const handleFormSuccess = () => {
    setShowForm(false);
    setShowSuccessMessage(true);
  };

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
    <div>

      {/* ✅ FORM */}
      {showForm && (
        <EnrollmentForm
          onClose={handleCloseForm}
          onSubmitSuccess={handleFormSuccess}
        />
      )}

      {/* ✅ SUCCESS MESSAGE */}
      {showSuccessMessage && (
        <div className="success-message-top">
          <span>Form Submitted Successfully!</span>
          <button onClick={() => setShowSuccessMessage(false)}>✕</button>
        </div>
      )}

      <Navbar />

      {/* ✅ SECTIONS */}
      <div className="component-spacing"><AI_Internship1 /></div>
      <div className="component-spacing"><AI_Internship2 /></div>
      <div className="component-spacing"><AI_Internship3 /></div>
      <div className="component-spacing"><Whatwedo /></div>
      <div className="component-spacing"><AI_FAQ1 /></div>

      <Footer />

      {/* ✅ FLOAT BUTTON */}
      <motion.button className="blog-enroll-btn" onClick={handleOpenForm}>
        Enroll Now
      </motion.button>

      {/* ✅ WHATSAPP */}
      <a
        href="https://wa.me/9345794514"
        className="whatsapp-icon"
        target="_blank"
        rel="noreferrer"
      >
        <FaWhatsapp size={40} color="white" />
      </a>

      <div>
        <SocialMedia/>
      </div>

    </div>
  );
}

export default Full_AI_Intern;