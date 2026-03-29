import React from 'react'
import "../Css_files/Ai_4.css"
import img from "../images/document3.jpg"
import img1 from "../images/document4.jpg"
function Ai_4() {
  return (
    <>
        <div className="certification-container">
          <h2 className="certification-title">BEST Artificial Intelligence CERTIFICATIONS</h2>
           <p className="certification-description">
                  The entire training includes real-world projects and highly valuable case studies.
                  ISO® certification provides global recognition of the relevant skills, thereby opening opportunities across the world.
                </p>
                <div className="certificate-images">
                  <img src={img} alt="Vertical Certificate" className="certificate vertical" />
                  <img src={img1} alt="Vertical Certificate" className="certificate vertical" />
                </div>
        </div>
        </>    
  )

}

export default Ai_4
