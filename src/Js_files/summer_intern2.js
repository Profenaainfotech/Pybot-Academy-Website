import React from 'react';
import "../Css_files/summer_intern2.css"
import internImage from '../images/summer2.jpg';

const Summer_intern2 = () => {
  return (
    <div className="intern-sec-wrapper">
      <div className="intern-sec-imgbox">
        <img src={internImage} alt="Intern at TCS" />
      </div>
      <div className="intern-sec-text">
        <h4>Training and industry</h4>
        <h1>Experience in one program.</h1>
        <p>
        The program is designed to train you on cutting edge data science, analytics and AI skills while offering you a fulltime internship opportunity at Data Science 
        </p>
      </div>
    </div>
  );
};

export default Summer_intern2;
