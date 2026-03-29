import React, { useEffect } from 'react';
import '../Css_files/data_intern2.css';

const DataInternship2= () => {
  useEffect(() => {
    const elements = document.querySelectorAll('.fade-in');
    elements.forEach(el => {
      el.classList.add('visible');
    });
  }, []);

  return (
    <div className="container fade-in">
      <h1 className="title">WHY DATA SCIENCE INTERNSHIP</h1>
      <div className="steps">
        <div className="step">
          <div className="circle blue">
            <span>01</span>
          </div>
          <div className="content">
            <h2 className=" blue-text">INTERNSHIP</h2>
            <p>INTAKE PROCESS</p>
          </div>
        </div>
        <div className="arrow">→</div>
        <div className="step">
          <div className="circle purple">
            <span>02</span>
          </div>
          <div className="content">
            <h2 className=" purple-text">PROJECTS</h2>
            <p>PROOF OF CONCEPTS EXECUTION</p>
          </div>
        </div>
        <div className="arrow">→</div>
        <div className="step">
          <div className="circle orange">
            <span>03</span>
          </div>
          <div className="content">
            <h2 className="orange-text">DELIVERY</h2>
            <p>PROJECT DEMOS & DELIVERABLES</p>
          </div>
        </div>
      </div>
      <div className="extras">
        <img src="https://cdn-icons-png.flaticon.com/512/942/942748.png" alt="certificate icon" className="icon" />
        <ul>
          <li>✔ INTERNSHIP CERTIFICATE</li>
          <li>✔ EXPERIENCE LETTER</li>
          <li>✔ WHITE PEPER PUBLICATION</li>
        </ul>
      </div>
    </div>
  );
};

export default DataInternship2;
