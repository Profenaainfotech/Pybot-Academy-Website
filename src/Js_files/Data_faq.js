import React, { useState } from "react";
import "../Css_files/data_internfaq.css";

const faqs = [
  {
    question: "What is a Data Science Internship Program?",
    answer:
      "A Data Science Internship Program is a practical training opportunity that allows aspiring data scientists to gain real-world experience in data analysis, machine learning, and related technologies."
  },
  {
    question: "Why Data Science Internship Program?",
    answer:
      "The program helps participants build hands-on skills, work on real projects, and enhance their resumes for better career opportunities in data science."
  },
  {
    question: "How to apply for this Data Science Internship?",
    answer:
      "You can apply through the official DataMites website by filling out the application form and submitting the required documents."
  },
  {
    question: "Will I get certification for the Data Science Internship program?",
    answer:
      "Yes, you will receive a certificate upon successful completion of the internship program."
  },
  {
    question: "Do I need to pay for this Data Science Internship?",
    answer:
      "Some programs may require a nominal fee for administrative and mentorship support. Please check the official details."
  },
  {
    question: "Will I get paid during the Data Science Internship program?",
    answer:
      "Payment policies vary by program. Some internships are unpaid while others may offer stipends."
  },
  {
    question:
      "Do I need to come to the office to do this Data Science Internship with DataMites?",
    answer:
      "Most of the internships are remote and can be done from the comfort of your home."
  }
];

const Data_FAQ1 = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
    <h1 className="custom-faq-title">FAQ'S</h1>
    <div className="custom-faq-container">
      <div className="custom-faq-wrapper">
        {faqs.map((faq, index) => (
          <div className="custom-faq-item" key={index}>
            <div className="custom-faq-question" onClick={() => toggleFAQ(index)}>
              <div className="custom-faq-text">{faq.question}</div>
              <div className="custom-toggle-icon">{openIndex === index ? "−" : "+"}</div>
            </div>
            {openIndex === index && (
              <div className="custom-faq-answer">
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  </>

  );
};

export default Data_FAQ1;
