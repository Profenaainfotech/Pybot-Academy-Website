import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import '../Css_files/fullpagehome.css';
import Navbar from './Nav';
import Slide from './slide';
import Service from './service';
import Content2 from './content';
import Footer from './footer';
import Planning from './Planing';
import Pricing from './Pricing';
import Courses from './Courses';
import Certification from './certifications';
import SuccessStats from './Sucess';
import { FaWhatsapp } from 'react-icons/fa';
import {Helmet} from "react-helmet";
import SocialMedia from './SocialMedia';

const EnrollmentForm = ({ onClose, onSubmitSuccess }) => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Form Submitted Successfully");
    onSubmitSuccess();

    const formData = new FormData(event.target);
    formData.append("access_key", "d15612b3-bf3d-4658-a3bd-ee397d9d59da");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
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

const fadeIn = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const Fullhomepage = () => {
  const [showForm, setShowForm] = useState(true);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  const location = useLocation();
  const successRef = useRef(null);

  useEffect(() => {
    if (location.state?.scrollTo === 'success-section') {
      successRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [location]);

  const handleFormSuccess = () => {
    setShowForm(false);
    setShowSuccessMessage(true);
  };

  return (
    <div>
      <Helmet>
  <meta property="og:image" content="https://pybotacademy.com/pybot_logo-removebg-preview.png" />
  <meta name="twitter:image" content="https://pybotacademy.com/pybot_logo-removebg-preview.png" />
</Helmet>

      <Helmet>
  <title>Home Page | PyBot Academy</title>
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


      {showForm && <EnrollmentForm onClose={() => setShowForm(false)} onSubmitSuccess={handleFormSuccess} />}

      {showSuccessMessage && (
        <div className="success-message-top">
          <span>Form Submitted Successfully!</span>
          <button className="close-success-btn" onClick={() => setShowSuccessMessage(false)}>✕</button>
        </div>
      )}
       
      <Navbar /><br /><br />

      <motion.div className="component-spacing" variants={fadeIn} initial="hidden" whileInView="visible">
        <Slide />
      </motion.div>

      <motion.div className="component-spacing" variants={fadeIn} initial="hidden" whileInView="visible">
        <Service />
      </motion.div>

      <motion.div className="component-spacing" variants={fadeIn} initial="hidden" whileInView="visible">
        <Courses />
      </motion.div>

      <motion.div className="component-spacing" variants={fadeIn} initial="hidden" whileInView="visible">
        <Certification />
      </motion.div>

      <motion.div className="component-spacing" variants={fadeIn} initial="hidden" whileInView="visible">
        <Planning />
      </motion.div>

      <motion.div
        ref={successRef}
        className="component-spacing"
        variants={fadeIn}
        initial="hidden"
        whileInView="visible"
      >
        <SuccessStats />
      </motion.div>

      <motion.div className="component-spacing" variants={fadeIn} initial="hidden" whileInView="visible">
        <Pricing />
      </motion.div>

      <motion.div className="component-spacing" variants={fadeIn} initial="hidden" whileInView="visible">
        <Footer />
      </motion.div>

           <motion.button
                   className="blog-enroll-btn"
                   onClick={() => setShowForm(true)}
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
</motion.a>

<div>
  <SocialMedia />
</div>

    </div>
  );
};

export default Fullhomepage;