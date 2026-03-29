import React from 'react'
import "../Css_files/ML_5.css"
import { Link } from 'react-router-dom';

function ML_5() {
    return (
        <div className="ds-course-container">
          <div className="ds-course-header">
            <div className="ds-course-blue-bar" />
            <h2>ABOUT Machine Learning  TRAINING COURSE</h2>
          </div>
          <p className="ds-course-text">
           Machine Learning is marking its graph on a high note by expanding its width in creating great career opportunities currently.
            It is one of the most happening fields in business today. <strong>DataMites</strong> is offering the Data Science Training program
            on wide range of aspects. The certifications from DataMites are IABAC (International Association of Business and Analytics
            Certification) accredited which is a global certification.
          </p>
          <p className="ds-course-text">
            The course is designed (for both beginners and professionals) to enhance their skill basket and achieve their career goals.
            The course includes different key branches that would hold data science tight together, such as,
            <strong> Certified Machine Learning  course, Statistics for Machine Learning  course, Python for Data Science course,
            Machine Learning  with R course</strong> and <strong>Diploma in Data Science</strong>.
          </p>
          <Link to="/contact" className="ds-course-enquire-link">
          Enquire Now
         </Link>
        </div>
      );
}

export default ML_5;
