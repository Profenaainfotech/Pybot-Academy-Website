import React from 'react'
import "../Css_files/Datas1.css";
import img from "../images/symbol1.jpg";
import img2 from "../images/symbol2.jpg";
import img3 from "../images/symbol3-removebg-preview.png"

function Datas1() {
  return (
      <div className="certification-container">
        <h2 className="title">
          <span className=""></span> DATA SCIENCE CERTIFICATION AUTHORITIES
        </h2>
        <div className="logos-container">
          <div className="logo-item">
            <img src={img} alt="React Logo" className="logo" />
            <span className="logo-text">MSME</span>
          </div>
          <div className="logo-item">
            <img src={img2} alt="React Logo" className="logo" />
            <span className="logo-text">MINISTRY OF COPERATE AFFAIRS</span>
          </div>
          <div className="logo-item">
            <img src={img3} alt="React Logo" className="logo" />
            <span className="logo-text">ISO</span>
          </div>
          
        </div>
      </div>
    );
    };    

export default Datas1
