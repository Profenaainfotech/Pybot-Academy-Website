import React from 'react'
import Navbar from './Nav';
import Footer from './footer';
import "../Css_files/blog_sub1.css"
import img from "../images/Ai_blog2.jpg"
import { Link } from 'react-router-dom';

function Blog_sub6() {
  return (
    <div>
       <Navbar/>
       <div className="blog-sub1-container fade-in">
      <div className="blog-sub1-image-section">
        <img
          src={img}

          className="blog-sub1-image"
        />
      </div>
      <div className="blog-sub1-text-section">
        <h1>
        AI Meets Robotics
        </h1>
        <div className="blog-sub1-breadcrumb">
        <Link to="/"><span>Home</span> <span className="divider">/</span></Link>
        <Link to="/blog">  <span>Blog</span> <span className="divider">/</span></Link>
         <span className="current">
         Robots powered by intelligent algorithms.
          </span>
        </div>
      </div>
    </div>


     {/* Additional Content Below */}
     <div className="blog-sub1-content">
  <p>
    When Artificial Intelligence (AI) meets Robotics, machines gain the ability to perceive, learn, and make decisions, enabling intelligent behavior in the physical world.
    This fusion drives innovation in automation, smart machines, and autonomous systems.
  </p>
  <ul>
    <li>
      <strong>1. What is AI in Robotics?</strong><br />
      AI in robotics involves integrating intelligent algorithms into robots, allowing them to perform tasks that require perception, reasoning, and adaptation.
    </li>
    <li>
      <strong>2. Core Capabilities</strong><br />
      Perception Enables robots to interpret their environment using sensors and cameras.<br />
      Decision-Making Allows robots to plan and make informed choices.<br />
      Learning Helps robots improve performance over time through experience.
    </li>
    <li>
      <strong>3. Key Technologies</strong><br />
      Machine Learning, Computer Vision, Natural Language Processing, and Sensor Fusion are commonly used AI techniques in robotics.
    </li>
    <li>
      <strong>4. Benefits of AI-Powered Robots</strong><br />
      Increased autonomy, precision, adaptability, and efficiency in performing complex tasks without constant human intervention.
    </li>
    <li>
      <strong>5. Real-World Applications</strong><br />
      Used in manufacturing, healthcare robotics, autonomous vehicles, service robots, agriculture, and space exploration.
    </li>
  </ul>
</div><br /><br />




        

       <Footer/>
    </div>
  )
}

export default Blog_sub6
