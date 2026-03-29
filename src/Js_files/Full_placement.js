import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from "./Nav";
import Footer from './footer';
import PlacementPage from './Placement_1';
import Placement_2 from './Placement_2';
import Gallery1 from './Gallery1';
import { FaWhatsapp } from 'react-icons/fa';
import '../Css_files/Full_gallery.css';
import Testimonial1 from './Testimonial1';
import Hiring_Partners from './Hiring_Partners';
import Placement3 from './Placement3';
import SocialMedia from './SocialMedia';


const fadeIn = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const EnrollmentForm = ({ onClose }) => (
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

function Full_placement() {
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const hasFormBeenClosed = localStorage.getItem('formClosed');
    if (!hasFormBeenClosed) {
      setShowForm(true);
    }
  }, []);

  const handleCloseForm = () => {
    setShowForm(false);
    localStorage.setItem('formClosed', 'true');
  };

  return (
    <div className={showForm ? "blur-background" : ""}>
      {showForm && <EnrollmentForm onClose={handleCloseForm} />}

      <motion.div variants={fadeIn} initial="hidden" animate="visible">
        <Navbar /><br></br><br></br>
      </motion.div>

      <motion.div variants={fadeIn} initial="hidden" animate="visible">
        <PlacementPage />
      </motion.div>


      <motion.div variants={fadeIn} initial="hidden" animate="visible">
        <Placement_2 />
      </motion.div>

      <motion.div variants={fadeIn} initial="hidden" animate="visible">
        <Testimonial1 />
      </motion.div>

      <motion.div variants={fadeIn} initial="hidden" animate="visible">
        <Hiring_Partners />
      </motion.div>

      <motion.div variants={fadeIn} initial="hidden" animate="visible">
        <Placement3 />
      </motion.div>


      <motion.div variants={fadeIn} initial="hidden" animate="visible">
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
}

export default Full_placement;
