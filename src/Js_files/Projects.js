import React from "react";
import "../Css_files/Projects.css";

import proj1 from "../images/project1.jpg";
import proj2 from "../images/project2.jpg";
import proj3 from "../images/project3.jpg";
import proj4 from "../images/project4.jpg";

const projects = [
  {
    title: "Student Performance Prediction System",
    problem: "Manual tracking of student performance was inefficient.",
    solution: "Built ML model to predict student outcomes and improve training.",
    tech: "Python, Machine Learning",
    img: proj1,
  },
  {
    title: "Sales Data Analytics Dashboard",
    problem: "Client struggled to analyze large sales data.",
    solution: "Created interactive dashboard for real-time insights.",
    tech: "Python, Power BI",
    img: proj2,
  },
  {
    title: "AI Chatbot for Customer Support",
    problem: "Manual customer handling caused delays.",
    solution: "Developed NLP chatbot for automation.",
    tech: "Python, NLP, AI",
    img: proj3,
  },
  {
    title: "Fraud Detection System",
    problem: "Hard to detect fraudulent transactions.",
    solution: "Implemented ML anomaly detection system.",
    tech: "Machine Learning, Data Analysis",
    img: proj4,
  },
];

const Projects = () => {
  return (
    <section className="projects-section">

      {/* HEADER */}
      <div className="projects-header">
        <h1>Our Projects</h1>
        <p>
          Real-time AI, Machine Learning and Data Science solutions delivered for clients
        </p>
      </div>

      {/* GRID */}
      <div className="projects-grid">
        {projects.map((item, index) => (
          <div className="project-card" key={index}>

            {/* IMAGE */}
            <div className="project-img">
              <img src={item.img} alt={item.title} />
            </div>

            {/* CONTENT */}
            <div className="project-body">
              <h3>{item.title}</h3>

              <p className="project-text">
                <strong>Problem:</strong> {item.problem}
              </p>

              <p className="project-text">
                <strong>Solution:</strong> {item.solution}
              </p>

              <div className="project-tech">
                {item.tech}
              </div>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
};

export default Projects;