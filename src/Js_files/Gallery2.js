import React from "react";
import "../Css_files/Gallery2.css";
import { motion } from "framer-motion";

import pongal1 from "../images/pybot11.jpg";
import pongal2 from "../images/pongal2.jpeg";

import annual1 from "../images/annualday1.jpeg";
import annual2 from "../images/annualday3.jpeg";

import newyear1 from "../images/newyear1.jpeg";
import newyear2 from "../images/annualday2.jpg";

const Gallery2 = () => {
  return (
    <section className="moments-section">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <h2 className="moments-heading"> Our Memorable Moments</h2>

        <p className="moments-subtext">
          At Pybot Academy, every celebration brings us closer. These moments
          reflect joy, culture, and unforgettable memories shared together.
        </p>

        {/* Pongal */}
        <div className="moment-block">
          <h3 className="moment-title"> Pongal Celebration</h3>
          <div className="moment-images">
            <img src={pongal1} alt="Pongal" />
            <img src={pongal2} alt="Pongal" />
          </div>
        </div>

        {/* Annual Day */}
        <div className="moment-block">
          <h3 className="moment-title"> Annual Day Celebration</h3>
          <div className="moment-images">
            <img src={annual1} alt="Annual Day" />
            <img src={annual2} alt="Annual Day" />
          </div>
        </div>

        {/* New Year */}
        <div className="moment-block">
          <h3 className="moment-title"> New Year Celebration</h3>
          <div className="moment-images">
            <img src={newyear1} alt="New Year" />
            <img src={newyear2} alt="New Year" />
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Gallery2;