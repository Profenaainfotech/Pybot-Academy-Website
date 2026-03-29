import React from "react";
import "../Css_files/Courses.css";
import { Link } from "react-router-dom";

const courses = [
  "DATA SCIENCE COURSES",
  "ARTIFICIAL INTELLIGENCE COURSES",
  "DATA ANALYTICS COURSES",
  "PYTHON COURSES",
  "MACHINE LEARNING COURSES",
  "POWER BI COURSE",
];

const colors = ["#4169E1", "#8A2BE2", "#FF6B6B", "#FF1493", "#20B2AA", "#8A2BE2"];

const Courses = () => {
  return (
    <div className="courses-container">
      <h2 className="title" style={{ fontSize: "32px" }}>
        <span className="bar"></span>POPULAR TRAINING COURSES
      </h2>
      <div className="courses-grid">
        {courses.map((course, index) => (
          <div
            key={index}
            className="course-card animate-course"
            style={{ width: "300px", height: "150px" }}
          >
            <span
              className="bar-left"
              style={{ backgroundColor: colors[index] }}
            ></span>

            {course === "DATA SCIENCE COURSES" && (
              <Link to="/datascience" style={{ textDecoration: "none", color: "inherit" ,  fontFamily: "Poppins, sans-serif" }}>
                {course}
              </Link>
            )}
            {course === "ARTIFICIAL INTELLIGENCE COURSES" && (
              <Link to="/AI" style={{ textDecoration: "none", color: "inherit",  fontFamily: "Poppins, sans-serif" }}>
                {course}
              </Link>
            )}
            {course === "DATA ANALYTICS COURSES" && (
              <Link to="/Data_anal" style={{ textDecoration: "none", color: "inherit",  fontFamily: "Poppins, sans-serif" }}>
                {course}
              </Link>
            )}
            {course === "PYTHON COURSES" && (
              <Link to="/datascience" style={{ textDecoration: "none", color: "inherit" ,  fontFamily: "Poppins, sans-serif"}}>
                {course}
              </Link>
            )}
            {course === "MACHINE LEARNING COURSES" && (
              <Link to="/ML" style={{ textDecoration: "none", color: "inherit" ,  fontFamily: "Poppins, sans-serif" }}>
                {course}
              </Link>
            )}
            {course === "POWER BI COURSE" && (
              <Link to="/datascience" style={{ textDecoration: "none", color: "inherit" ,  fontFamily: "Poppins, sans-serif"}}>
                {course}
              </Link>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Courses;
