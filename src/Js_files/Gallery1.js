import React from "react";
import "../Css_files/Gallery1.css";
import { motion } from "framer-motion";

import img1 from "../images/admission1.jpeg";
import img2 from "../images/admission4.jpg";
import img3 from "../images/admission10.jpg";
import img4 from "../images/admission5.jpg";
import img5 from "../images/admission3.jpeg";
import img6 from "../images/admission6.jpg";
import img7 from "../images/admission7.jpg";
import img8 from "../images/admission9.jpg";

const Gallery1 = () => {
  return (
    <section className="admission-gallery">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="gallery-heading">🎓 Pybot Academy Admissions</h2>

        <p className="gallery-subtext">
          A glimpse of our students beginning their journey with Pybot Academy.
        </p>

        <div className="gallery-grid">
          {[img1, img2, img3, img4, img5, img6,img7,img8].map((img, index) => (
            <div className="gallery-card" key={index}>
              <img src={img} alt={`Admission ${index}`} />
              <div className="gallery-overlay">
                <span>Admission Moment</span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Gallery1;