// components/BlogContent1.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import "../Css_files/blogcontent1.css";
import { Helmet } from "react-helmet";
import img1 from "../images/ai_blog_2.jpg";
import img2 from "../images/Ml_blog_1.png";
import img3 from "../images/data_blog_1.jpg";
import img4 from "../images/Data_blog1.jpg"; 
import img5 from "../images/ml_blog_2.jpg";
import img6 from "../images/Ai_blog2.jpg";

const cardData = [
  {
    title: "Understanding AI Models",
    date: "April 10, 2025",
    description: "Explore how AI models are built, trained, and deployed in real-world scenarios.",
    image: img1,
    link: "/blog_sub1",
  },
  {
    title: "Machine Learning Algorithms",
    date: "April 8, 2025",
    description: "Supervised and unsupervised learning systems explained clearly.",
    image: img2,
    link: "/blog_sub2",
  },
  {
    title: "Data Science Visualizations",
    date: "April 6, 2025",
    description: "Present insights using charts and dashboards.",
    image: img3,
    link: "/blog_sub3",
  },
  {
    title: "Deep Learning & Neural Nets",
    date: "April 4, 2025",
    description: "A crash course into the brains of machines.",
    image: img4,
    link: "/blog_sub4",
  },
  {
    title: "Big Data & AI",
    date: "April 2, 2025",
    description: "Mining meaning from massive datasets.",
    image: img5,
    link: "/blog_sub5",
  },
  {
    title: "AI Meets Robotics",
    date: "March 30, 2025",
    description: "Robots powered by intelligent algorithms.",
    image: img6,
    link: "/blog_sub6",
  },
  {
    title: "What is Power BI?",
    date: "sep 16, 2025",
    description: "Robots powered by intelligent algorithms.",
    image: img6,
    link: "/blog_sub6",
  },
];

const BlogCard = ({ title, date, description, image, link }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(link);
  };

  return (
    <>
        <div className="blog-container">
      {/* ✅ SEO Helmet */}
      <Helmet>
        <title>
          Power BI Training & Data Visualization in Pollachi, Ramanathapuram,
          Coimbatore, Udumelpet & Kinathukadavu
        </title>
        <meta
          name="description"
          content="Learn Microsoft Power BI for data visualization and business insights. Training in Pollachi, Ramanathapuram, Coimbatore, Udumelpet & Kinathukadavu."
        />
        <meta
          name="keywords"
          content="Power BI training Coimbatore, Power BI course Pollachi, Power BI coaching Ramanathapuram, Power BI classes Udumelpet, Power BI institute Kinathukadavu, Microsoft Power BI training near me, data visualization training Coimbatore"
        />
        
      </Helmet>

      {/* ✅ Blog Content */}
      <article className="blog-article">
        <h1>Power BI Training & Data Visualization</h1>
        <p>
          Power BI is one of the most popular tools for data analysis and
          visualization. Whether you’re a student, analyst, or business
          professional, it helps you turn raw data into interactive dashboards
          and insights.
        </p>

        <h2>What is Power BI?</h2>
        <p>
          Power BI is a data visualization and business intelligence tool from
          Microsoft. It allows you to:
        </p>
        <ul>
          <li>Connect to different data sources (Excel, SQL, cloud apps, etc.)</li>
          <li>Clean and transform data</li>
          <li>Build interactive charts and dashboards</li>
          <li>Share reports with your team or organization</li>
        </ul>

        <h2>Why Use Power BI?</h2>
        <ul>
          <li>Easy to use: Drag-and-drop interface, no heavy coding required</li>
          <li>
            Interactive dashboards: Explore your data with filters and slicers
          </li>
          <li>
            Integration with Microsoft tools: Works smoothly with Excel, Teams,
            and Azure
          </li>
        </ul>

        <h2>Power BI Training in Your Location</h2>
        <p>
          If you’re in <strong>Pollachi, Ramanathapuram, Coimbatore, Udumelpet,
          or Kinathukadavu</strong>, you can join our Power BI training
          programs to gain practical, job-ready skills. Our training helps
          students, analysts, and business professionals turn raw data into
          meaningful insights.
        </p>
        <p>
          Whether you’re a beginner or an experienced analyst, our{" "}
          <strong>Power BI courses in Coimbatore and nearby towns</strong> are
          designed to help you grow your career in data analysis and
          visualization.
        </p>
      </article>
    </div>
    <motion.div className="card" whileHover={{ scale: 1.05 }} onClick={handleClick}>
      <img src={image} alt={title} className="card-img" />
      <div className="card-body">
        <h3>{title}</h3>
        <p className="card-date">{date}</p>
        <p className="card-desc">{description}</p>
      </div>
    </motion.div>
    </>
  );
};

const BlogContent1 = () => {
  return (
    <div className="grid-container">
      {cardData.map((card, index) => (
        <BlogCard key={index} {...card} />
      ))}
    </div>
  );
};

export default BlogContent1;
