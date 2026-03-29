import React from 'react'
import "../Css_files/Ai_3.css"
import { Link } from 'react-router-dom'
function Ai_3() {
  return (
    <div className="banner-container">
      <h2 className="banner-text">ARE YOU LOOKING TO UPSKILL YOUR TEAM ?</h2>
     <Link to="/Contact"> <button className="banner-button">Enquire Now</button>  </Link>
    </div>
  )
}

export default Ai_3
