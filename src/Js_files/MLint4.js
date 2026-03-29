import React, { useState } from "react";
import "../Css_files/MLint4.css";

const faqData = [
  {
    question: "What is a Machine Learning Internship?",
    answer:
      "A Machine Learning Internship provides hands-on experience in building predictive models, working with data, and applying algorithms to solve real-world problems."
  },
  {
    question: "Who can apply for this internship?",
    answer:
      "Students and graduates from Computer Science, IT, Data Science, or related fields can apply. Beginners with basic programming knowledge are also welcome."
  },
  {
    question: "What skills will I gain during the internship?",
    answer:
      "You will learn data preprocessing, model building, machine learning algorithms, and tools like Python, Pandas, and Scikit-learn."
  },
  {
    question: "Is this internship project-based?",
    answer:
      "Yes, the internship is focused on real-time projects where you will work on real datasets and practical use cases."
  },
  {
    question: "Will I receive a certificate after completion?",
    answer:
      "Yes, you will receive a professional certificate upon successful completion of the internship."
  },
  {
    question: "Do you provide placement support?",
    answer:
      "Yes, we provide career guidance, resume building, and placement assistance to help you start your career in Machine Learning."
  }
];

const MLint4 = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="ml4-faq-section">

      {/* HEADER */}
      <div className="ml4-faq-header">
        <h2> FAQs</h2>
        <p>
          Find answers to the most common questions about our machine learning internship program.
        </p>
      </div>

      {/* FAQ LIST */}
      <div className="ml4-faq-container">
        {faqData.map((item, index) => (
          <div
            key={index}
            className={`ml4-faq-card ${activeIndex === index ? "active" : ""}`}
          >
            <div
              className="ml4-faq-question"
              onClick={() => toggleFAQ(index)}
            >
              <h4>{item.question}</h4>
              <span>{activeIndex === index ? "−" : "+"}</span>
            </div>

            <div className="ml4-faq-answer">
              <p>{item.answer}</p>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};

export default MLint4;