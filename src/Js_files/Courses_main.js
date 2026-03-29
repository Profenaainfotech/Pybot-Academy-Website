import React, { useEffect, useState } from 'react';
import '../Css_files/Courses_main.css';
import { FaReact } from 'react-icons/fa';
import backgroundImage from '../images/background-image.jpg'; 

const Courses_main = () => {
    const [animate, setAnimate] = useState(false);

    useEffect(() => {
        setAnimate(true);
    }, []);

    return (
        <div className={`container ${animate ? 'fade-in' : ''}`}>
            <div className="overlay"></div>
            <div className="content">
                <h1>DATA SCIENCE COURSES <FaReact /></h1>
                <p className="rating">⭐⭐⭐⭐⭐ 4.8 (56,150) reviews</p>
                <ul>
                    <li>Course covers Python/R, Statistics, Machine Learning algorithms, Business aspects, and Tableau.</li>
                    <li>Intensive 3 months weekdays & weekends Classroom/LVC Training and 4 months LIVE Project mentoring.</li>
                    <li>Unlimited access to Data Science Cloud Lab for practice.</li>
                </ul>
                <div className="accreditation">Accredited by</div>
                <img src="iabac-logo.png" alt="IABAC Logo" className="logo" />
                <div className="features">
                    <span>5+ Live Projects</span>
                    <span>Placement Assistance</span>
                    <span>Course Syllabus</span>
                </div>
            </div>
        </div>
    );
};

export default Courses_main;
