import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from './Nav';
import Contact_content from './Contact_content';
import Footer from './footer';
import Contact_map from './contact_map';
import { FaWhatsapp } from 'react-icons/fa';
import { Helmet } from 'react-helmet';
import SocialMedia from './SocialMedia';
const fadeIn = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const EnrollmentForm = ({ onClose }) => {
  return (
    <div className="overlay">
      <div className="form-container">
        <button className="close-btn" onClick={onClose}>✕</button>
        <h2 className="form-title">Enroll now</h2>
        <input type="text" placeholder="First Name" className="form-input" />
        <input type="text" placeholder="Last Name" className="form-input" />
        <input type="email" placeholder="Email" className="form-input" />
        <input type="tel" placeholder="Phone Number" className="form-input" />
        <select className="form-input">
          <option>Select a Program</option>
          <option>Data Science</option>
          <option>Machine Learning</option>
          <option>Data Analyst</option>
          <option>Artificial Intelligence</option>
        </select>
        <textarea placeholder="Additional Message" className="form-input textarea-large"></textarea>
        <button className="submit-btn">Join Us</button>
      </div>
    </div>
  );
};

function Full_contact() {
  const [showForm, setShowForm] = useState(false);

  const handleCloseForm = () => setShowForm(false);

  return (
    <div className={showForm ? "blur-background" : ""}>
      {showForm && <EnrollmentForm onClose={handleCloseForm} />}
      <Helmet>
  <meta property="og:image" content="https://pybotacademy.com/pybot_logo-removebg-preview.png" />
  <meta name="twitter:image" content="https://pybotacademy.com/pybot_logo-removebg-preview.png" />
    </Helmet>


      <Helmet>
  <title>Contact Us | PyBot Academy</title>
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


      <Navbar /><br></br><br></br>

      <motion.div variants={fadeIn} initial="hidden" whileInView="visible">
        <Contact_content />
      </motion.div>

      <motion.div variants={fadeIn} initial="hidden" whileInView="visible">
        <Contact_map />
      </motion.div>

      <motion.div variants={fadeIn} initial="hidden" whileInView="visible">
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

                     <div>
                      <SocialMedia/>
                     </div>
                   </motion.a>
    </div>
  );
}

export default Full_contact;
