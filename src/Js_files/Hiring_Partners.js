import React from "react";
import "../Css_files/Hiring_Partners.css";

import hcl from "../images/hcl.jpg";
import wipro from "../images/wipro.jpg";
import tcs from "../images/tcs.jpg";
import infosys from "../images/infosys.jpg";
import cognizant from "../images/cognizant.jpg";
import accenture from "../images/accenture.jpg";
import capgemini from "../images/capgemini.jpg";
import ibm from "../images/ibm.jpg";
import techmahindra from "../images/techmahindra.jpg";
import microgenesis from "../images/microgenesis.jpg";

const companies = [
  hcl,
  wipro,
  tcs,
  infosys,
  cognizant,
  accenture,
  capgemini,
  ibm,
  techmahindra,
  microgenesis,
];

const Hiring_Partners = () => {
  return (
    <section className="hiring-section">
      <h2 className="hiring-heading"> Our Hiring Partners 🤝</h2>

      <p className="hiring-subtext">
        Our students connect with top companies and build successful careers.
      </p>

      <div className="marquee">
        <div className="marquee-content">
          {/* Duplicate logos for infinite effect */}
          {[...companies, ...companies].map((logo, index) => (
            <div className="company-card" key={index}>
              <img src={logo} alt="company logo" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hiring_Partners;