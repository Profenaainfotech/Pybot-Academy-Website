import React from 'react'
import Navbar from './Nav';
import Footer from './footer';
import "../Css_files/blog_sub1.css"
import img from "../images/ml_blog_2.jpg"
import { Link } from 'react-router-dom';

function Blog_sub5() {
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
        Big Data & AI
        </h1>
        <div className="blog-sub1-breadcrumb">
        <Link to="/"><span>Home</span> <span className="divider">/</span></Link>
        <Link to="/blog">  <span>Blog</span> <span className="divider">/</span></Link>
         <span className="current">
         Mining meaning from massive datasets.",
          </span>
        </div>
      </div>
    </div>


     {/* Additional Content Below */}
     <div className="blog-sub1-content">
  <p>
    Big Data and Artificial Intelligence (AI) together form a powerful combination, enabling systems to process vast amounts of information and make intelligent decisions.
    Their synergy is transforming industries by unlocking deeper insights and automation at scale.
  </p>
  <ul>
    <li>
      <strong>1. What is Big Data?</strong><br />
      Big Data refers to extremely large datasets that are complex and grow rapidly, making them difficult to process with traditional methods.
    </li>
    <li>
      <strong>2. Role of AI in Big Data</strong><br />
      AI helps analyze, interpret, and derive patterns from massive datasets, turning raw data into actionable knowledge.
    </li>
    <li>
      <strong>3. Characteristics of Big Data</strong><br />
      Volume Large amounts of data.<br />
      Velocity High speed of data generation and processing.<br />
      Variety Different types and sources of data (structured, unstructured).<br />
      Veracity Data quality and accuracy.
    </li>
    <li>
      <strong>4. Technologies Used</strong><br />
      Tools like Hadoop, Spark, and Kafka are used for handling Big Data, while AI models process and analyze this data for insights.
    </li>
    <li>
      <strong>5. Applications of Big Data & AI</strong><br />
      Used in real-time analytics, predictive maintenance, fraud detection, customer behavior analysis, and smart cities.
    </li>
  </ul>
</div><br /><br />



        

       <Footer/>
    </div>
  )
}

export default Blog_sub5
