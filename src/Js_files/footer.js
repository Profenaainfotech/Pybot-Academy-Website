import React from "react";
import "../Css_files/Footer.css";
import { Link } from "react-router-dom";
const Footer = () => {
  return (
    <footer className="custom-footer">
      <div className="custom-footer-container">
        <div className="custom-footer-section">
          <h2 className="custom-footer-heading">Terms & Policies</h2>
          <ul>
            <li>Terms & Conditions</li>
            <li>Refund Policy</li>
            <li>Privacy Policy</li>
            <li>Rescheduling Policy</li>
          </ul>
          <h2 className="custom-footer-heading">Call us on</h2>
          <ul>
            <li>+91 9345794514</li>
            <li>+91 9944897638</li>
          </ul>
        </div>
        <div className="custom-footer-section">
          <h2 className="custom-footer-heading">Resources</h2>
          <ul>
         <Link to="/datascience"> <li>Data Science </li> </Link>
         <Link to="/Data_intern">   <li>Data Science Internship</li> </Link>
         <Link to="/Ai">  <li>AI </li> </Link>
         <Link to="/Ai_intern">  <li>AI Internship</li> </Link>
         <Link to="/Data_anal">  <li>Data Analyst</li> </Link>
         <Link to="/Data_intern">  <li>Data Analyst Internship</li> </Link>
         <Link to="/ML">  <li>Machine Learning</li> </Link>
         <Link to="/ML_intern">  <li>Machine Learning Internship</li> </Link>
         <Link to="/mock">  <li>Webinars</li> </Link>
          </ul>
        </div>
        <div className="custom-footer-section">
          <h2 className="custom-footer-heading">Partners</h2>
          <ul>
            <li>Corporate Program</li>
            <li>Refer and Earn</li>
            <li>University Program</li>
            <li>Affiliate Program</li>
            <li>Placement Assistance Team</li>
          </ul>
          <h2 className="custom-footer-heading">Follow Us</h2>
          <div className="custom-social-icons">
            <a
            href="https://www.facebook.com/pybotacademy/"
            className="custom-icon facebook"
            target="_blank"
             rel="noopener noreferrer"
             ></a>
           <a
              href="https://www.linkedin.com/in/yourprofile"
              className="custom-icon linkedin"
              target="_blank"
              rel="noopener noreferrer"
            ></a>
            <a
              href="https://www.youtube.com/@Pybot-AIDS"
              className="custom-icon youtube"
              target="_blank"
              rel="noopener noreferrer"
            ></a>
            <a
              href="https://www.instagram.com/pybot_academy/"
              className="custom-icon instagram"
              target="_blank"
              rel="noopener noreferrer"
            ></a>
          </div>

        </div>
        <div className="custom-footer-section">
          <h2 className="custom-footer-heading">Company</h2>
          <ul>
         <Link to="/about"><li>About Us</li></Link>   
         <Link to="/contact">  <li>Contact Us</li></Link> 
         <Link to="/Faq">  <li>FAQs</li></Link> 
          </ul>
        </div>
      </div>


      {/* ✅ COPYRIGHT */}
      <div className="custom-footer-bottom">
        <p>© 2025 Profenaa Infotech. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
