import React from "react";
import "../Css_files/certification.css";

const courses = [
  {
    title: "CERTIFIED DATA SCIENTIST",
    description: [
      "ISO Global Certifications",
      "Comprehensive: Math, Stats, Machine Learning, Python, R, Tableau",
      "8-month | 700 Learning Hours",
      "Internship | Job Assistance",
    ],
    color: "#808080",
    icon: "📊",
  },
  {
    title: "AI ENGINEER",
    description: [
      "ISO Global Certifications",
      "Comprehensive: Computer vision, NLP, Deep Learning, Reinforcement Learning",
      "9-Month | 780 Learning Hours",
      "Internship | Job Assistance",
    ],
    color: "#1E90FF",
    icon: "🤖",
  },
  {
    title: "CERTIFIED DATA ANALYST",
    description: [
      "ISO Global Certifications",
      "Analysis, Stats, Visual Analytics, Data Modeling & Predictive Modeling",
      "6-Month | 200 Learning Hours",
      "Internship | Placements",
    ],
    color: "#FF4500",
    icon: "📈",
  },
];

const Certification = () => {
  return (
    <div className="courses-container">
      <h2 className="title">
        <span className="bar"></span>POPULAR CAREER ORIENTED COURSES
      </h2>
      <div className="courses-grid">
        {courses.map((course, index) => (
          <div key={index} className="course-card" style={{ borderColor: course.color }}>
            <div className="course-icon" style={{ backgroundColor: course.color }}>
              {course.icon}
            </div>
            <div className="course-content">
              <h3 className="course-title">{course.title}</h3>
              <ul>
                {course.description.map((desc, idx) => (
                  <li key={idx}>✔ {desc}</li>
                ))}
              </ul>
            </div>
            <div className="course-badge">🏆</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Certification;
