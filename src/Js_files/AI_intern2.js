import React, { useEffect } from 'react';
import '../Css_files/AI_intern2.css';

const AI_Internship2 = () => {

  useEffect(() => {
    const elements = document.querySelectorAll('.fade-up');
    elements.forEach((el, i) => {
      setTimeout(() => {
        el.classList.add('show');
      }, i * 200);
    });
  }, []);

  return (
    <section className="ai-process">

      <div className="header fade-up">
        <h1>Why Choose AI Internship?</h1>
        <p>Structured learning path designed to give you real-world experience</p>
      </div>

      {/* STEPS */}
      <div className="process-grid">

        <div className="process-card fade-up">
          <div className="number blue">01</div>
          <h2>Internship Intake</h2>
          <p>Get onboarded with structured guidance and clear learning roadmap.</p>
        </div>

        <div className="process-card fade-up">
          <div className="number purple">02</div>
          <h2>Real-Time Projects</h2>
          <p>Work on real-world AI problems and build proof-of-concepts.</p>
        </div>

        <div className="process-card fade-up">
          <div className="number orange">03</div>
          <h2>Project Delivery</h2>
          <p>Present demos and deliver industry-level solutions confidently.</p>
        </div>

      </div>

      {/* BENEFITS */}
      <div className="benefits fade-up">
        <div className="benefit-box">
          <img 
            src="https://cdn-icons-png.flaticon.com/512/942/942748.png" 
            alt="certificate" 
          />
          <div>
            <h3>Internship Certificate</h3>
            <p>Recognized certification after completion</p>
          </div>
        </div>

        <div className="benefit-box">
          <img 
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" 
            alt="experience" 
          />
          <div>
            <h3>Experience Letter</h3>
            <p>Boost your professional credibility</p>
          </div>
        </div>

        <div className="benefit-box">
          <img 
            src="https://cdn-icons-png.flaticon.com/512/2991/2991108.png" 
            alt="publication" 
          />
          <div>
            <h3>White Paper Publication</h3>
            <p>Showcase your research and innovation</p>
          </div>
        </div>
      </div>

    </section>
  );
};

export default AI_Internship2;