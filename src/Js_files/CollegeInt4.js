import React, { useState } from "react";
import "../Css_files/AI_Faq.css"; 

const faqData = [
  {
    question: "What is a college internship program?",
    answer:
      "A college internship program allows students to gain real-world experience by working on live projects related to their field of study."
  },
  {
    question: "Who can apply for college internships?",
    answer:
      "College students from any degree or department can apply. Most internships are designed for beginners as well as intermediate learners."
  },
  {
    question: "What are the benefits of doing an internship?",
    answer:
      "Internships help you gain practical knowledge, improve skills, build confidence, and increase your chances of getting a job after graduation."
  },
  {
    question: "Are college internships online or offline?",
    answer:
      "Many internships are available in both online and offline modes, allowing students to choose based on their convenience."
  },
  {
    question: "Will I receive a certificate after completion?",
    answer:
      "Yes, most internship programs provide a certificate which adds value to your resume and career profile."
  },
  {
    question: "Do internships help in placements?",
    answer:
      "Yes, internships significantly improve placement opportunities by giving you industry exposure and hands-on experience."
  }
];

const CollegeInt4 = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-clean">

      {/* HEADER */}
      <div className="faq-header">
        <div className="faq-title-row">
          <span className="faq-icon">🎓</span>
          <h1> FAQs?</h1>
        </div>
      </div>

      {/* FAQ LIST */}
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

export default CollegeInt4;
