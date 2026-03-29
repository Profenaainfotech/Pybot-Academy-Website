import React from 'react'
import "../Css_files/Ai_1.css"
import img from "../images/symbol1.jpg"
import img1 from "../images/symbol2.jpg"
import img2 from "../images/symbol3.jpg"

function Ai_1() {
  return (
   <>    
      <div className="certification-container">
            <h2 className="title">
              <span className=""></span> Artificial Intelligence  CERTIFICATION AUTHORITIES
            </h2>
            <div className="logos-container">
              <div className="logo-item">
                <img src={img} alt="React Logo" className="logo" />
                <span className="logo-text">MSME</span>
              </div>
              <div className="logo-item">
                <img src={img1} alt="React Logo" className="logo" />
                <span className="logo-text">MINISTRY OF COPERATE AFFAIR</span>
              </div>
              <div className="logo-item">
                <img src={img2} alt="React Logo" className="logo" />
                <span className="logo-text">ISO®</span>
              </div>

            </div>
          </div>
       </>   
  )
}

export default Ai_1
