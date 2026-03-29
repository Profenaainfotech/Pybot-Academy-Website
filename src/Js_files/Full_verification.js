import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import Verification_1 from './Verification_1';
import Navbar from "./Nav";
import Footer from './footer';
import '../Css_files/fullpagehome.css';
import "../Css_files/Full_dataintern.css";
import DownloadButton from './DownloadButton';
import SocialMedia from './SocialMedia';
import Datas4 from './datas4';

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
          <option>Mock Program - AI</option>
          <option>Mock Program - ML</option>
          <option>Mock Program - Data Science</option>
          <option>Mock Program - Web Dev</option>
        </select>
        <textarea placeholder="Additional Message" className="form-input textarea-large"></textarea>
        <button className="submit-btn">Join Us</button>
      </div>
    </div>
  );
};

function Full_verification() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className={showForm ? "blur-background" : ""}>
      {showForm && <EnrollmentForm onClose={() => setShowForm(false)} />}

      <Navbar /><br></br><br></br>


      <motion.div className="section-space" variants={fadeIn} initial="hidden" whileInView="visible">
        <Verification_1 />
      </motion.div>

   <motion.div className="section-space" variants={fadeIn} initial="hidden" whileInView="visible">
        <Datas4 />
      </motion.div>


          <DownloadButton/>

      <Footer />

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
}

export default Full_verification;
