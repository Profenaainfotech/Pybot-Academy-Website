import React, { useState } from "react";
import "../Css_files/faq.css";

const faqs = [
  {
    category: "Data Science",
    questions: [
      {
        question: "What are the key skills required to become a Data Scientist?",
        answer:
          "A Data Scientist needs skills in programming (Python, R), data visualization, statistics, machine learning, SQL, and big data technologies. Strong problem-solving abilities and domain knowledge are also crucial.",
      },
      {
        question: "What is Data Science?",
        answer:
          "Data Science is a multidisciplinary field that involves extracting insights from data using various techniques, including statistics, data analysis, and machine learning.",
      },
      {
        question: "What are the most commonly used tools and libraries?",
        answer:
          "Some popular tools and libraries include: Programming Languages: Python, R. Libraries: Pandas, NumPy, Scikit-Learn, TensorFlow, PyTorch. Visualization: Matplotlib, Seaborn, Tableau. Big Data Technologies: Apache Spark, Hadoop.",
      },
      {
        question: "What is Artificial Intelligence?",
        answer:
          "Artificial Intelligence (AI) is a broad field that aims to create systems that can mimic human intelligence.",
      },
    ],
  },
  {
    category: "Artificial Intelligence",
    questions: [
      {
        question: "What is Machine Learning (ML)?",
        answer:
          "Machine Learning (ML) is a subset of AI that enables systems to learn from data without explicit programming.",
      },
      {
        question: "What are some real-world applications of AI in different industries?",
        answer:
          "Healthcare: AI-powered diagnostics, personalized medicine, and drug discovery. Finance: Fraud detection, algorithmic trading, and risk assessment. Retail: Recommendation systems, demand forecasting, and chatbots. Manufacturing: Predictive maintenance, quality control, and automation.",
      },
      {
        question: "What are the most common algorithms used in Machine Learning?",
        answer:
          "Some widely used ML algorithms include: Regression: Linear Regression, Logistic Regression. Classification: Decision Trees, Random Forest, SVM, Naïve Bayes. Clustering: K-Means, DBSCAN, Hierarchical Clustering. Neural Networks: Feedforward NN, CNN, RNN.",
      },
      {
        question: "How do you evaluate the performance of a Machine Learning model?",
        answer:
          "Model performance is evaluated using various metrics: Regression: MSE, R-squared. Classification: Accuracy, Precision, Recall, F1-score, AUC-ROC. Clustering: Silhouette Score, Davies-Bouldin Index. Cross-validation: K-Fold Cross Validation.",
      },
    ],
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq-section">
      <h1 className="faq-title">Frequently Asked Questions</h1>
      <div className="faq-container">
        {faqs.map((category, catIndex) => (
          <div key={catIndex} className="faq-category">
            <h2 className="faq-category-title">{category.category}</h2>
            {category.questions.map((faq, index) => {
              const isOpen = openIndex === `${catIndex}-${index}`;
              return (
                <div
                  key={index}
                  className={`faq-item ${isOpen ? "open" : ""}`}
                  onClick={() => toggleFAQ(`${catIndex}-${index}`)}
                >
                  <div className="faq-question">
                    {faq.question}
                    <span className="arrow">{isOpen ? "▲" : "▼"}</span>
                  </div>
                  {isOpen && <div className="faq-answer">{faq.answer}</div>}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQ;
