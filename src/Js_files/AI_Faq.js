import React, { useState } from "react";
import "../Css_files/AI_Faq.css";

const faqData = [
  {
    question: "What is an AI Internship Program?",
    answer:
      "An AI Internship Program provides hands-on experience in artificial intelligence, machine learning, and real-world project development."
  },
  {
    question: "Who can apply for this internship?",
    answer:
      "Students, graduates, and professionals interested in AI, data science, or software development can apply."
  },
  {
    question: "Is this internship online or offline?",
    answer:
      "The internship is flexible and can be completed online from anywhere."
  },
  {
    question: "Will I get a certificate?",
    answer:
      "Yes, you will receive an industry-recognized certificate upon completion."
  },
  {
    question: "Do I need prior experience?",
    answer:
      "Basic programming knowledge is helpful, but beginners can also apply."
  }
];

const AI_Faq = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-clean">

      {/* 🔷 HEADER */}
      <div className="faq-header">
        <div className="faq-title-row">
          <span className="faq-icon">❓</span>
          <h1>Frequently Asked Questions</h1>
        </div>

        

        
      </div>

      {/* 🔷 FAQ LIST */}
      <div className="faq-wrapper">
        {faqData.map((item, index) => (
          <div
            key={index}
            className={`faq-card ${activeIndex === index ? "active" : ""}`}
          >
            {/* QUESTION */}
            <div
              className="faq-question"
              onClick={() => toggleFAQ(index)}
            >
              <h3>{item.question}</h3>
              <span className="icon">
                {activeIndex === index ? "−" : "+"}
              </span>
            </div>

            {/* ANSWER */}
            <div className="faq-answer">
              <p>{item.answer}</p>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};

export default AI_Faq;