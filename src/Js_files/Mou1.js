import React from 'react'
import "../Css_files/Mou1.css"
import img from "../images/mou1.jpg"
function Mou1() {
  return (
    <div className="mou1-container">
    <div className="mou1-header">
      <h1>Memorandum of Understanding</h1>
    </div>

    
    <div className="mou1-content">
      <div className="mou1-image">
        <img src={img} alt="Sample MOU Document" />
      </div>
      <div className="mou1-text">
        <h2>Here is What's in the Memorandum of Understanding:</h2>
        <ul>
          <li>
            An agreement that covers terms and details of an understanding between two parties
          </li>
          <li>
            Sample agreement text that's easy to customize and use
          </li>
          <li>
            Created (and approved) by legal experts
          </li>
        </ul>
      </div>
    </div>
  </div>
  )
}

export default Mou1
