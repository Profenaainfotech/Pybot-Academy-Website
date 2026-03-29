import React from 'react';
import "../Css_files/about.css";
import img1 from "../images/Rectangle 23068.png";
import { Link } from 'react-router-dom';

function Contact() {
  return (
    <div>

      <section className="blur-img">
        <div className="container">
          <div className="row">
            <div className="abt-img">
              <h1>Contact Us</h1>
              <ul className="abt-cont">
                <li>    <Link to="/" className="nav-link active">Home</Link></li>
                <img src={img1} alt="breadcrumb" />
                <li><p>Contact Us</p></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

    </div>

  );
}

export default Contact;
