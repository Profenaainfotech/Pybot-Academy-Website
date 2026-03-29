import React from 'react'
import Navbar from './Nav';
import Footer from './footer';
import "../Css_files/blog_sub1.css"
import img from "../images/Ml_blog_1.png"
import { Link } from 'react-router-dom';

function Blog_sub2() {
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
          Machine Learning Algorithms
        </h1>
        <div className="blog-sub1-breadcrumb">
        <Link to="/"><span>Home</span> <span className="divider">/</span></Link>
        <Link to="/blog">  <span>Blog</span> <span className="divider">/</span></Link>
         <span className="current">
            Supervised and unsupervised learning systems explained clearly.
          </span>
        </div>
      </div>
    </div>


     {/* Additional Content Below */}
     <div className="blog-sub1-content">
  <p>
    Machine Learning (ML) algorithms are the foundation of intelligent systems that learn from data.
    They help machines make decisions, predictions, or categorizations based on experience.
  </p>
  <ul>
    <li>
      <strong>1. What is a Machine Learning Algorithm?</strong><br />
      A Machine Learning algorithm is a procedure or method that allows computers to learn from and make predictions or decisions based on data.
    </li>
    <li>
      <strong>2. Categories of ML Algorithms</strong><br />
      Supervised Learning Learns from labeled data to make predictions.<br />
      Unsupervised Learning Identifies patterns and structures in unlabeled data.<br />
      Reinforcement Learning Learns optimal actions through trial and error using feedback.
    </li>
    <li>
      <strong>3. Training Algorithms</strong><br />
      Algorithms adjust internal parameters by minimizing error on training data to improve performance on unseen data.
    </li>
    <li>
      <strong>4. Evaluation Techniques</strong><br />
      Algorithms are evaluated using metrics such as accuracy, confusion matrix, precision, recall, and F1-score.
    </li>
    <li>
      <strong>5. Applications of ML Algorithms</strong><br />
      They are widely used in recommendation systems, fraud detection, natural language processing, image recognition, and more.
    </li>
  </ul>
</div><br /><br />


        

       <Footer/>
    </div>
  )
}

export default Blog_sub2
