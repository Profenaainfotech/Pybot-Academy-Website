import React, { useEffect, useState } from "react";
import "../Css_files/mou3.css";

import slide1 from "../images/Mou2.jpg";
import slide2 from "../images/Mou3.jpeg";
import slide3 from "../images/mou4.jpg";
import slide4 from "../images/Mou5.png";
import slide5 from "../images/Mou6.jpg";
import slide6 from "../images/bit.jpeg";

const data = [
  { img: slide1, location: "SVS GROUP OF INSTITUTIONS" },
  { img: slide6, location: "BANNARI AMMAN INSTITUTE OF TECHNOLOGY"},
  { img: slide2, location: "St. Peter's College of Engineering and Technology" },
  { img: slide3, location: "Dr.Mahalingam group of Institutions" },
  { img: slide4, location: "NV Polytechnic College" },
  { img: slide5, location: "Bharath Deemed University Chennai" },
];

function Mou3() {

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const slider = setInterval(() => {
      setIndex((prev) => (prev + 1) % data.length);
    }, 4000);

    return () => clearInterval(slider);
  }, []);

  return (
    <section className="mou-section">

      <div className="mou-container">

        {/* TEXT */}
        <div className="mou-center-content">
          <h1>Memorandum of Understanding</h1>

          <h2>Here is What's in the Memorandum of Understanding</h2>

          <p>
            An agreement that covers terms and details of an understanding between two parties.
            Sample agreement text that's easy to customize and use.
            Created and approved by legal experts.
          </p>

          <button className="mou-btn">Explore</button>
        </div>


        {/* SLIDER */}
        <div className="mou-slider">

          {data.map((item, i) => (
            <div
              key={i}
              className={`mou-slide ${i === index ? "active" : ""}`}
            >
              <img src={item.img} alt={item.location} />

              <div className="mou-overlay"></div>

              <div className="mou-location">
                📍 {item.location}
              </div>
            </div>
          ))}

        </div>


        {/* DOTS */}
        <div className="mou-dots">

          {data.map((_, i) => (
            <span
              key={i}
              className={`dot ${i === index ? "active" : ""}`}
              onClick={() => setIndex(i)}
            ></span>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Mou3;