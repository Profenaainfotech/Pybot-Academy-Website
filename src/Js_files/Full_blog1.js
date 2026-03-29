import React, { useState } from 'react';
import { motion } from 'framer-motion';
import BlogContent1 from './Blog_content1';
import Blog_content2 from './blog_content2';
import Navbar from "./Nav";
import Footer from './footer';
import { FaWhatsapp } from 'react-icons/fa';
import '../Css_files/full_blog.css';
import { Helmet } from 'react-helmet';

// Enrollment Form Component
const EnrollmentForm = ({ onClose, onSubmitSuccess }) => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Form Submitted Successfully!");

    // Call the onSubmitSuccess function to show the success message in Full_blog1
    onSubmitSuccess();

    const formData = new FormData(event.target);
    formData.append("access_key", "d15612b3-bf3d-4658-a3bd-ee397d9d59da"); // Using the access key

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
        
        {/* Displaying the result message */}
        <p>{result}</p>
        
        <form onSubmit={onSubmit}>
          <input type="text" placeholder="First Name" className="form-input" name="first_name" required />
          <input type="text" placeholder="Last Name" className="form-input" name="last_name" required />
          <input type="email" placeholder="Email" className="form-input" name="email" required />
          <input type="tel" placeholder="Phone Number" className="form-input" name="number" required />
          <select className="form-input" name="program" required>
            <option>Select a Program</option>
            <option>College Internship - AI</option>
            <option>College Internship - ML</option>
            <option>College Internship - Web Dev</option>
            <option>College Internship - Data Science</option>
          </select>
          <textarea placeholder="Additional Message" className="form-input textarea-large" name="message" required></textarea>
          <button className="submit-btn">Join Us</button>
        </form>
      </div>
    </div>
  );
};

const fadeIn = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

function Full_blog1() {
  const [showForm, setShowForm] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  const handleCloseForm = () => {
    setShowForm(false);
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setShowSuccessMessage(true);
  };

  return (
   <>
   <Helmet>
  <meta property="og:image" content="https://pybotacademy.com/pybot_logo-removebg-preview.png" />
  <meta name="twitter:image" content="https://pybotacademy.com/pybot_logo-removebg-preview.png" />
</Helmet>

   <Helmet>
  <title>Blog| PyBot Academy</title>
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

    <motion.div
      variants={fadeIn} initial="hidden" animate="visible"
      className="full-blog-container"
    >
      
      <motion.div variants={fadeIn} initial="hidden" animate="visible">
        <Navbar /><br></br><br></br>
      </motion.div>


      {/* Content sections */}
      <div className="blog-content2-spacing section-spacing" variants={fadeIn} initial="hidden" animate="visible">
        <Blog_content2 />
      </div>

      <div className="section-spacing" variants={fadeIn} initial="hidden" animate="visible">
        <BlogContent1 />
      </div>

      <div className="section-spacing" variants={fadeIn} initial="hidden" animate="visible">
        <Footer />
      </div>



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

      {/* Display Enrollment Form */}
      {showForm && <EnrollmentForm onClose={handleCloseForm} onSubmitSuccess={handleFormSuccess} />}

      {/* Success Message */}
      {showSuccessMessage && (
        <div className="success-message-top">
          <span>Form Submitted Successfully!</span>
          <button className="close-success-btn" onClick={() => setShowSuccessMessage(false)}>✕</button>
        </div>
      )}
    </motion.div>

    </>
  );
}

export default Full_blog1;
