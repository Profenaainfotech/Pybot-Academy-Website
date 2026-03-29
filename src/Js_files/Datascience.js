import React from 'react'
import "../Css_files/datascience.css"
import { Link } from 'react-router-dom'
import img1 from "../images/Rectangle 23068.png";
import Navbar from './Nav'
import "../Css_files/Full_datascience.css"


function Datascience() {
  return (
    <div>
    <section className="hero-section">
    <div className="container">
      <div className="hero-content">
        <h1 className="fade-in">Data Science</h1>
        <ul className="breadcrumb">
          <li><Link to="/" className="nav-link">Home</Link></li>
          <img src={img1} alt="breadcrumb" className="breadcrumb-icon" />
          <li><p style={{ color: 'white' }}>About Us</p></li>
        </ul>
      </div>
    </div>
  </section>
  <section>
    <Navbar/>
  </section>
  </div>
  )
}

export default Datascience
