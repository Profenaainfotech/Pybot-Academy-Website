import React from 'react'
import Navbar from './Nav';
import Footer from './footer';
import "../Css_files/blog_sub1.css"
import img from "../images/ai_blog_2.jpg"
import { Link } from 'react-router-dom';

function Blog_sub1() {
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
          Understanding AI Models
        </h1>
        <div className="blog-sub1-breadcrumb">
        <Link to="/"><span>Home</span> <span className="divider">/</span></Link>
        <Link to="/blog">  <span>Blog</span> <span className="divider">/</span></Link>
         <span className="current">
          Explore how AI models are built, trained, and deployed in real-world scenarios
          </span>
        </div>
      </div>
    </div>


     {/* Additional Content Below */}
     <div className="blog-sub1-content">
          <p>
            Artificial Intelligence (AI) models are the backbone of modern intelligent systems.
            They enable machines to perform tasks that typically require human intelligence.
          </p>
          <ul>
            <li>
              <strong>1. What is an AI Model?</strong><br />
              An AI model is a mathematical framework designed to learn patterns from data and make decisions or predictions.
            </li>
            <li>
              <strong>2. Types of AI Models</strong><br />
              - <em>Supervised Learning:</em> Trained on labeled data.<br />
              - <em>Unsupervised Learning:</em> Discovers patterns in unlabeled data.<br />
              - <em>Reinforcement Learning:</em> Learns through feedback and rewards.
            </li>
            <li>
              <strong>3. Training Process</strong><br />
              The model is trained using a dataset, adjusting internal parameters to reduce prediction errors.
            </li>
            <li>
              <strong>4. Model Evaluation</strong><br />
              Performance is assessed using metrics like accuracy, precision, recall, and F1-score.
            </li>
            <li>
              <strong>5. Real-World Applications</strong><br />
              AI models are used in healthcare, finance, autonomous vehicles, customer support, and more.
            </li>
          </ul>
        </div><br></br><br></br>

        

       <Footer/>
    </div>
  )
}

export default Blog_sub1
