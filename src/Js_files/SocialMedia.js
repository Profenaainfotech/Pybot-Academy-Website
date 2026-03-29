import React from "react";
import "../Css_files/SocialMedia.css";
import { FaFacebookF, FaInstagram, FaYoutube, FaLinkedinIn } from "react-icons/fa";

const SocialMedia = () => {
  return (
    <div className="social-bar">
      <a href="https://www.facebook.com/pybotacademy/" target="_blank" rel="noreferrer">
        <FaFacebookF />
      </a>
      <a href="https://www.instagram.com/pybot_academy/" target="_blank" rel="noreferrer">
        <FaInstagram />
      </a>
      <a href="https://www.youtube.com/channel/UCSTvrgSrwwi5hx3mdkXLX5A" target="_blank" rel="noreferrer">
        <FaYoutube />
      </a>
      <a href="https://www.linkedin.com/in/muthu-raj-profenaa/" target="_blank" rel="noreferrer">
        <FaLinkedinIn />
      </a>
    </div>
  );
};

export default SocialMedia;