import React from 'react';
import "../Css_files/about.css";
import img1 from "../images/Rectangle 23068.png";
import { Link } from 'react-router-dom';

function About() {
  return (
    <>
    <div className="about-container">
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <h1 className="fade-in">About Us</h1>
            <ul className="breadcrumb">
              <li><Link to="/" className="nav-link">Home</Link></li>
              <img src={img1} alt="breadcrumb" className="breadcrumb-icon" />
              <li><p style={{ color: 'white' }}>About Us</p></li>
            </ul>
          </div>
        </div>
      </section>
    </div>
    </>
  );
}

export default About;