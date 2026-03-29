import React from "react";
import "../Css_files/whatwedo.css";
import img from "../images/pybot4.jpg"
import img1 from "../images/pybot1.jpg"
import img2 from "../images/pybot6.jpg"
import { Link, useNavigate } from 'react-router-dom';


const Whatwedo = () => {
    const navigate = useNavigate();
  
    const handleClick = () => {
      navigate('/', { state: { scrollTo: 'success-section' } });
    };
  
    const handleInternshipClick = () => {
      navigate('/Data_intern', { state: { scrollTo: 'internship-section' } });
    };
    
  return (
    <section className="teaching-section">
      <h1 className="main-heading">What We Do ?</h1>

      <div className="approach-container">
        <div className="approach-item">
          <div className="image-container">
            <img
              src={img}
              alt="Fun & Learn"
            />
          </div>
          <button className="approach-button" onClick={handleClick}>Project</button>
        </div>

        <div className="approach-item">
          <div className="image-container">
            <img
                src={img1}
              alt="Lunch Time"
            />
          </div>
       <button className="approach-button" onClick={handleInternshipClick}>Internship</button>
        </div>

        <div className="approach-item">
          <div className="image-container">
            <img
               src={img2}
              alt="Practice Time"
            />
          </div>
      <Link to="/placement">   <button className="approach-button">Training & Placement</button></Link>
        </div>
      </div>
    </section>
  );
};

export default Whatwedo;
