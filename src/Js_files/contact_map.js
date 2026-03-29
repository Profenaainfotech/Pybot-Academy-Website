import React from 'react';
import "../Css_files/map.css";
import { FaExpand, FaDirections, FaMapMarkedAlt } from "react-icons/fa";

function ContactMap() {
  return (
    <div className="map-section fade-in-scale">
      <div className="map-info">
        <h2 className="map-title">PYBOT AI & DATA SCIENCE ACADEMY</h2>
        <p className="map-address"> No 14 , First floor, Agni Amman Complex, Bus stand, Raja Mill Rd, backside, Pollachi, Tamil Nadu 642001</p>
        <p className="map-phone">+91 9345794514</p>
        <p className="map-email">pybotrobotics@gmail.com</p>
      </div>
      <div className="map-container">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3920.9595909942436!2d77.00308597451591!3d10.660244561327124!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba839d4cf135d73%3A0xcb05a6b2e0b097dc!2sPYBOT%20AI%20%26%20DATA%20SCIENCE%20ACADEMY%20(Best%20PYTHON%20%2C%20AI%20%26%20ML%20%2C%20Data%20science%20TRAINING%20INSTITUTE)!5e0!3m2!1sen!2sin!4v1742888597474!5m2!1sen!2sin" 
          allowFullScreen="" 
          loading="lazy">
        </iframe>
        <div className="map-controls">
          <a href="https://goo.gl/maps/abcd" target="_blank" rel="noopener noreferrer" className="map-btn">
            <FaExpand /> Fullscreen
          </a>
          <a href="https://www.google.com/maps/dir/?api=1&destination=Empire+State+Building" target="_blank" rel="noopener noreferrer" className="map-btn">
            <FaDirections /> Directions
          </a>
          <a href="https://www.google.com/maps/place/Empire+State+Building" target="_blank" rel="noopener noreferrer" className="map-btn">
            <FaMapMarkedAlt /> View on Map
          </a>
        </div>
      </div>
    </div>
  );
}

export default ContactMap;