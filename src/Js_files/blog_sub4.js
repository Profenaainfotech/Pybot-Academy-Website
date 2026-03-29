import React from 'react'
import Navbar from './Nav';
import Footer from './footer';
import "../Css_files/blog_sub1.css"
import img from "../images/Data_blog1.jpg"
import { Link } from 'react-router-dom';

function Blog_sub4() {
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
        Deep Learning & Neural Nets
        </h1>
        <div className="blog-sub1-breadcrumb">
        <Link to="/"><span>Home</span> <span className="divider">/</span></Link>
        <Link to="/blog">  <span>Blog</span> <span className="divider">/</span></Link>
         <span className="current">
         A crash course into the brains of machines.
          </span>
        </div>
      </div>
    </div>


     {/* Additional Content Below */}
     <div className="blog-sub1-content">
  <p>
    Deep Learning and Neural Networks are powerful techniques in artificial intelligence that mimic the human brain to solve complex problems.
    They are at the heart of breakthroughs in areas like image recognition, natural language processing, and robotics.
  </p>
  <ul>
    <li>
      <strong>1. What is Deep Learning?</strong><br />
      Deep Learning is a subset of machine learning that uses multi-layered neural networks to model high-level abstractions in data.
    </li>
    <li>
      <strong>2. What are Neural Networks?</strong><br />
      Neural Networks are computing systems inspired by the structure of the human brain, consisting of interconnected layers of nodes (neurons) that process input data.
    </li>
    <li>
      <strong>3. Key Components</strong><br />
      Input Layer Receives the raw data.<br />
      Hidden Layers Perform computations and extract features.<br />
      Output Layer Produces the final prediction or classification.
    </li>
    <li>
      <strong>4. Training Process</strong><br />
      Networks are trained using large datasets and optimization algorithms like backpropagation and gradient descent to minimize prediction errors.
    </li>
    <li>
      <strong>5. Applications of Deep Learning</strong><br />
      Used in self-driving cars, voice assistants, medical diagnostics, facial recognition, and more cutting-edge technologies.
    </li>
  </ul>
</div><br /><br />




        

       <Footer/>
    </div>
  )
}

export default Blog_sub4
