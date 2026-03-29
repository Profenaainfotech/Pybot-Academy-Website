import React from 'react';
// import { motion } from 'framer-motion';
import '../Css_files/Blog2.css';
import img1 from "../images/Ai_blog1.jpg"
import img2 from "../images/Ml_blog1.jpg"
import img3 from "../images/Data_blog1.jpg"
import img4 from "../images/ML_blog2.jpg"
import img5 from "../images/Ai_blog2.jpg"
import img6 from "../images/Ai_blog3.jpg"
import img7 from "../images/Data_blog2.jpg"
import img8 from "../images/Data_blog3.jpg"
import img9 from "../images/ML_bog3.jpg"


const blogData = [
    {
      title: 'Understanding AI Models',
      date: 'April 10, 2025',
      excerpt: 'Explore how AI models are built, trained, and deployed in real-world scenarios.',
      imageTag: <img src={img1} alt="AI Model" className="blog-image" />,
    },
    {
      title: 'Machine Learning Algorithms',
      date: 'April 8, 2025',
      excerpt: 'Supervised and unsupervised learning systems explained clearly.',
      imageTag: <img src={img2} alt="ML Algorithm" className="blog-image" />,
    },
    {
      title: 'Data Science Visualizations',
      date: 'April 6, 2025',
      excerpt: 'Present insights using charts and dashboards.',
      imageTag: <img src={img3} alt="Data Visualization" className="blog-image" />,
    },
    {
      title: 'Deep Learning & Neural Nets',
      date: 'April 4, 2025',
      excerpt: 'A crash course into the brains of machines.',
      imageTag: <img src={img4} alt="Deep Learning" className="blog-image" />,
    },
    {
      title: 'Big Data & AI',
      date: 'April 2, 2025',
      excerpt: 'Mining meaning from massive datasets.',
      imageTag: <img src={img5} alt="Big Data AI" className="blog-image" />,
    },
    {
      title: 'AI Meets Robotics',
      date: 'March 30, 2025',
      excerpt: 'Robots powered by intelligent algorithms.',
      imageTag: <img src={img6} alt="AI Robotics" className="blog-image" />,
    },
    {
      title: 'Natural Language Processing',
      date: 'March 28, 2025',
      excerpt: 'Machines that understand human language.',
      imageTag: <img src={img7} alt="NLP" className="blog-image" />,
    },
    {
      title: 'AI in the Cloud',
      date: 'March 25, 2025',
      excerpt: 'AI scaled by modern cloud infrastructure.',
      imageTag: <img src={img8} alt="Cloud AI" className="blog-image" />,
    },
    {
      title: 'Future of AI',
      date: 'March 22, 2025',
      excerpt: 'Exploring tomorrow’s possibilities today.',
      imageTag: <img src={img9} alt="Future of AI" className="blog-image" />,
    },
  ];
  
  function Blog2() {
    return (
      <div className="blog-grid-container">
        {blogData.map((item, index) => (
          <div
            className="blog-card"
           
          >
            {item.imageTag}
            <h3 className="blog-title">{item.title}</h3>
            <p className="blog-date">{item.date}</p>
            <p className="blog-excerpt">{item.excerpt}</p>
          </div>
        ))}
      </div>
    );
  }

export default Blog2;
