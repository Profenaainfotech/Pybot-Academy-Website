import React from "react";
import "../Css_files/Nav.css";
import logo from "../images/pybot_logo-removebg-preview.png";
import { Link } from "react-router-dom";

function Nav() {
  return (
    <nav className="navbar navbar-expand-lg">
      <div className="container-fluid">
        <a>
       <Link to="/"><img src={logo} alt="" className="logo1"></img><label className="pybot-label">PYBOT </label> </Link>
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse justify-content-center" id="navbarNav">
          <div className="navbar-nav">
          <Link to="/" className="nav-link active">Home</Link>
          <Link to="/about" className="nav-link active">About Us</Link>
            <div className="nav-item dropdown">
              <a className="nav-link dropdown-toggle" href="#" id="coursesDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                Courses
              </a>
              <ul className="dropdown-menu" aria-labelledby="coursesDropdown">
                <li><Link to="/datascience" className="dropdown-item" href="#">Data Science</Link></li>
                <li><Link to="/Data_anal" className="dropdown-item" href="#">Data Analytics</Link></li>
                <li><Link to="/Ai" className="dropdown-item" href="#">Artificial Intelligence</Link></li>
                <li><Link to="/ML" className="dropdown-item" href="#">Machine learning</Link></li>
              </ul>
            </div>

            <div className="nav-item dropdown">
              <a className="nav-link dropdown-toggle" href="#" id="internshipDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                Internship
              </a>
              <ul className="dropdown-menu" aria-labelledby="internshipDropdown">
                <li><Link to="/AI_intern"className="dropdown-item" href="#">AI Internship</Link></li>
                <li><Link to="/summer_intern" className="dropdown-item" href="#">Summer Internship</Link></li>
                <li><Link  to="/college_intern"className="dropdown-item" href="#">College Internship</Link></li>
                <li><Link  to="/Data_intern" className="dropdown-item" href="#">Data Science Internship</Link></li>
                <li><Link  to="/ML_intern"className="dropdown-item" href="#">Machine Learning Internship</Link></li>
              </ul>
            </div>


       
            <div className="nav-item dropdown">
              <a className="nav-link dropdown-toggle" href="#" id="flagshipDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                Flagship
              </a>
              <ul className="dropdown-menu" aria-labelledby="flagshipDropdown">
                <li><Link  to="/mou" className="dropdown-item" href="#">MOU</Link></li>
                <li><Link  to="/gallery"className="dropdown-item" href="#">Gallery</Link></li>
                <li><Link  to="/placement" className="dropdown-item" href="#">Placement</Link></li>
                <li><Link  to="/mock"className="dropdown-item" href="#">Mock Interview</Link></li>
                <li><Link  to="/blog" className="dropdown-item" href="#">Blog </Link></li>
              </ul>
            </div>
            <Link  to="/verification" className="nav-link" href="#">Certification Verification</Link>
            <Link to="/contact" className="nav-link active">Contact Us</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Nav;
