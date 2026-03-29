import React, { useEffect, useState } from "react";
import '../Css_files/pricing.css';
import { motion } from "framer-motion";
import img from "../images/Face1.png";
import img1 from "../images/Face2.png";
import img2 from "../images/Face3.png";

const testimonials = [
  {
    name: "Rujesh Kumar",
    // role: "Managing Director",
    image: <img src={img} alt="Rujesh Kumar" className="pricing-image" />,
    review:
      "Pybot Ai & Data Science Academy  enabled my transition into the IT sector. Even without a programming background, I found the instruction at DataMites, especially in Python and SQL, to be both effective and supportive. Got trained at . Good institute.",
    quote: "TCS"
  },
  {
    name: "Mohammed Irshad",
    // role: "CEO",
    image: <img src={img1} alt="Mohammed Irshad" className="pricing-image" />,
    review:
    "The demo session, led by Dhusyanth, made a lasting impression and inspired me to pursue a data science course. I successfully completed the data science training and internship at Pybot Ai & Data Science Academy  , which thoroughly prepared me for the industry.",
    quote: "Wipro"
       },
  {
    name: "Senguttuvan",
    // role: "Manager",
    image: <img src={img2} alt="Senguttuvan" className="pricing-image" />,
    review:
    "Everything here is just awesome. The trainers, the quality of training , the approach of training. The trainers are really supportive. Great approach for training adopted.Case studies approach has been used in training sessions. Overall good experience.",
    quote: "Cognizant"
},
];

const Pricing = () => {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  return (
    <div className="pricing-container">
      {testimonials.map((testimonial, index) => (
        <motion.div
          key={index}
          className={`pricing-card ${animate ? "animate" : ""}`}
          initial={{ opacity: 0, y: -100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.2 }}
          whileHover={{ scale: 1.05 }}
        >
          <div className="pricing-stars">★★★★★</div>
          <p className="pricing-review">{testimonial.review}</p>
          {testimonial.image}
          <h3 className="pricing-name">{testimonial.name}</h3>
          <p className="pricing-role">{testimonial.role}</p>
          <div className="pricing-quote">{testimonial.quote}</div>
        </motion.div>
      ))}
    </div>
  );
};

export default Pricing;  
