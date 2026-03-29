import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {Helmet} from "react-helmet";
//import "../Css_files/Full_datascience.css";
import "../Css_files/fullpagehome.css";
import Datas3 from "./Datas3";
import Datas4 from "./datas4";
import Footer from "./footer";
import Navbar from "./Nav";
import { FaWhatsapp } from "react-icons/fa";
import DataSci1 from "./DataSci1";
import DataSci2 from "./DataSci2";
import DataSci3 from "./DataSci3";
import DataSci4 from "./DataSci4";
import DataSci5 from "./DataSci5";
import SocialMedia from "./SocialMedia";
import Dataskill from "./Dataskill";

// ✅ FORM COMPONENT
const EnrollmentForm = ({ onClose, onSubmitSuccess }) => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Submitting...");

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

// ✅ MAIN COMPONENT
function Full_datascience() {
  const [showForm, setShowForm] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  // ✅ AUTO POPUP (ALWAYS ON LOAD & REFRESH)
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
      {/* FORM */}
      {showForm && (
        <EnrollmentForm
          onClose={handleCloseForm}
          onSubmitSuccess={handleFormSuccess}
        />
      )}

      {/* SUCCESS */}
      {showSuccessMessage && (
        <div className="success-message-top">
          <span>Form Submitted Successfully!</span>
          <button onClick={() => setShowSuccessMessage(false)}>✕</button>
        </div>
      )}

      <Navbar />

      <div className="component-spacing"><DataSci1 /></div>
      <div className="component-spacing"><DataSci2 /></div>
      
      <div className="component-spacing"><DataSci3 /></div>
      <div className="component-spacing"><DataSci4 /></div>
      <div className="component-spacing"><Dataskill /></div>
      <div className="component-spacing"><DataSci5 /></div>
     {/*} <div className="component-spacing"><Datas3 /></div>
      <div className="component-spacing"><Datas4 /></div>*/}

      <Footer />

      {/* BUTTON */}
      {/*<button className="enroll-btn" onClick={handleOpenForm}>
        Enroll Now
      </button>*/}

      <motion.button className="blog-enroll-btn" onClick={handleOpenForm}>
        Enroll Now
      </motion.button>

      {/* WHATSAPP */}
      <a href="https://wa.me/9345794514" className="whatsapp-icon" target="_blank" rel="noreferrer">
        <FaWhatsapp size={40} color="white" />
      </a>

      <div>
        <SocialMedia />
      </div>
    </div>
  );
}

export default Full_datascience;