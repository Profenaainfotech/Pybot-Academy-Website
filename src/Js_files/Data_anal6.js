import React, { useState }  from 'react'
import "../Css_files/Data_anal6.css"

function Data_anal6() {
    const faqs = [
        "Can I pay course fee in installment",
        "Do I have to buy any software?",
        "Is this Classroom or Online Course?",
        "Is the Exam fee included in the course fee?",
        "What if I miss a session?",
        "Do I get Job assistance?",
        "Is Statistics Necessary for Data Science?",
        "Is Python a must for Data Science?",
        "What are the Data Science Certifications provided by DataMites?"
      ];
    
      const [openIndex, setOpenIndex] = useState(null);
    
      const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
      };
    
      return (
        <div className="ds-course-container">
          <div className="ds-course-header">
            <div className="ds-course-blue-bar" />
            <h2>ABOUT DATA SCIENTIST TRAINING COURSE</h2>
          </div>
          <p className="ds-course-text">
            Data Science is marking its graph on a high note by expanding its width in creating great career opportunities currently.
            It is one of the most happening fields in business today. <strong>DataMites</strong> is offering the Data Science Training program
            on a wide range of aspects. The certifications from DataMites are IABAC (International Association of Business and Analytics
            Certification) accredited which is a global certification.
          </p>
          <p className="ds-course-text">
            The course is designed (for both beginners and professionals) to enhance their skill basket and achieve their career goals.
            The course includes different key branches that would hold data science tight together, such as,
            <strong> Certified Data Science course, Statistics for Data Science course, Python for Data Science course,
            Data Scientist with R course</strong> and <strong>Diploma in Data Science</strong>.
          </p>
          <button className="ds-course-enquire-btn">Enquire Now</button>
    
          <div className="faq-container">
            <div className="faq-header">
              <div className="faq-blue-bar" />
              <h2>FAQ’S OF DATA SCIENCE TRAINING COURSE</h2>
            </div>
            <div className="faq-list">
              {faqs.map((question, index) => (
                <div key={index} className="faq-item" onClick={() => toggleFAQ(index)}>
                  <div className="faq-question">
                    {question}
                    <span className="faq-icon">{openIndex === index ? "▲" : "▼"}</span>
                  </div>
                  {openIndex === index && (
                    <div className="faq-answer">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      );
}

export default Data_anal6
