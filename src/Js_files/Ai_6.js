import React, { useState } from 'react'
import "../Css_files/Ai_6.css"
function Ai_6() {
    const faqs = [
        "Can I pay course fee in installment",
        "Do I have to buy any software?",
        "Is this Classroom or Online Course?",
        "Is the Exam fee included in the course fee?",
        "What if I miss a session?",
        "Do I get Job assistance?",
        "Is Statistics Necessary for Data Science?",
        "Is Python a must for Artificial Intelligence?",
        "What are the Artificial Intelligence Certifications provided by DataMites?"
      ];
    
      const [openIndex, setOpenIndex] = useState(null);
    
      const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
      };
    
      return (
       <div>
    
          <div className="faq-container">
            <div className="faq-header">
              <div className="faq-blue-bar" />
              <h2>FAQ’S OF Artificial Intelligence TRAINING COURSE</h2>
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
      )
}

export default Ai_6
