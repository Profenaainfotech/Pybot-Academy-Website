import React, { useState } from "react";
import { motion } from "framer-motion";
import "../Css_files/fullabout.css";

import Footer from "./footer";
import Navbar from "./Nav";
import { FaWhatsapp } from "react-icons/fa";
import {Helmet} from "react-helmet";
import Content1 from "./Subcontent";
import Whatwedo from "./Whatwedo";
import FAQ from "./Faq";
import Testimonial from "./Testimonial";
import SocialMedia from "./SocialMedia";
// import Testimonial from "./Testimonial"

// Enrollment Form Component
const EnrollmentForm = ({ onClose, onSubmitSuccess }) => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Submitting...");
    onSubmitSuccess();

    const formData = new FormData(event.target);
    formData.append("access_key", "d15612b3-bf3d-4658-a3bd-ee397d9d59da"); // replace with your real access key

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        event.target.reset();
        setResult("Form Submitted Successfully!");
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
    <div className="overlay">
      <div className="form-container">
        <button className="close-btn" onClick={onClose}>✕</button>
        <h2 className="form-title">Enroll now</h2>
        <form onSubmit={onSubmit}>
          <input type="text" placeholder="First Name" className="form-input" name="first_name" required />
          <input type="text" placeholder="Last Name" className="form-input" name="last_name" required />
          <input type="email" placeholder="Email" className="form-input" name="email" required />
          <input type="tel" placeholder="Phone Number" className="form-input" name="number" required />
          <select className="form-input" name="program" required>
            <option>Select a Program</option>
            <option>Data Science</option>
            <option>Machine Learning</option>
            <option>Data Analyst</option>
            <option>Artificial Intelligence</option>
          </select>
          <textarea placeholder="Additional Message" className="form-input textarea-large" name="message" required></textarea>
          <button className="submit-btn">Join Us</button>
          <p>{result}</p>
        </form>
      </div>
    </div>
  );
};

// Animation variants
const fadeIn = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

// Main Component
function Full_about() {
  const [showForm, setShowForm] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  const handleOpenForm = () => {
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setShowSuccessMessage(true);
  };

  return (
    <div className={showForm ? "blur-background" : ""}>
      <Helmet>
  <meta property="og:image" content="https://pybotacademy.com/pybot_logo-removebg-preview.png" />
  <meta name="twitter:image" content="https://pybotacademy.com/pybot_logo-removebg-preview.png" />
</Helmet>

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

      

      {/* Show Success Message */}
      {showSuccessMessage && (
        <div className="success-message-top">
          <span>Form Submitted Successfully!</span>
          <button className="close-success-btn" onClick={() => setShowSuccessMessage(false)}>✕</button>
        </div>
      )}

      {/* Show Form */}
      {showForm && <EnrollmentForm onClose={handleCloseForm} onSubmitSuccess={handleFormSuccess} />}

      <Navbar /><br />

      {/* Content Sections */}
      <motion.div className="component-spacing" variants={fadeIn} initial="hidden" whileInView="visible">
       <Content1/>
      </motion.div>

      <motion.div className="component-spacing" variants={fadeIn} initial="hidden" whileInView="visible">
      <Whatwedo/>
      </motion.div>

      <motion.div className="component-spacing" variants={fadeIn} initial="hidden" whileInView="visible">
        <FAQ/>
      </motion.div>
       
      <motion.div className="component-spacing" variants={fadeIn} initial="hidden" whileInView="visible">
       <Testimonial/>
      </motion.div>

      <motion.div className="component-spacing" variants={fadeIn} initial="hidden" whileInView="visible">
        <Footer />
      </motion.div>

      {/* Enroll Now Button */}
      <motion.button
        className="blog-enroll-btn"
        onClick={handleOpenForm}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 100 }}
      >
        Enroll Now
      </motion.button>

      {/* WhatsApp Icon */}
      <motion.a
        href="https://wa.me/9345794514"
        className="whatsapp-icon"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2 }}
      >
        <div className="whatsapp-icon-container">
          <FaWhatsapp size={40} color="white" />
        </div>

        <div>
          <SocialMedia/>
        </div>
      </motion.a>

    </div>
  );
}

export default Full_about;
