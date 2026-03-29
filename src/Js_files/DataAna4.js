import React from "react";
import "../Css_files/DataAna4.css";

import img1 from "../images/dataana7.jpg";
import img2 from "../images/dataana4.jpg";
import img3 from "../images/dataana5.jpg";
import img4 from "../images/dataana6.jpg";
import img5 from "../images/dataana8.jpg";
import img6 from "../images/dataana3.jpg";

const DataAna4 = () => {

  const features = [
    {
      img: img1,
      title: "Industry-Oriented Curriculum",
      desc: "Designed based on real industry requirements."
    },
    {
      img: img2,
      title: "Hands-on Training",
      desc: "Work with real datasets and tools."
    },
    {
      img: img3,
      title: "Live Projects",
      desc: "Build real-world analytics projects."
    },
    {
      img: img4,
      title: "Expert Mentors",
      desc: "Learn from industry professionals."
    },
    {
      img: img5,
      title: "Certification",
      desc: "Get recognized certification."
    },
    {
      img: img6,
      title: "Placement Support",
      desc: "Resume + interview preparation."
    }
  ];

  return (
    <section className="da-features-new">

      <div className="da-features-container">

        {/* HEADER */}
        <div className="da-features-header">
          <h2>Course Features</h2>
          <p>Explore what makes our Data Analytics course stand out.</p>
        </div>

        {/* GRID */}
        <div className="da-features-grid">

          {features.map((item, index) => (
            <div key={index} className="da-feature-card">

              <img src={item.img} alt={item.title} />

              <div className="da-overlay">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default DataAna4;