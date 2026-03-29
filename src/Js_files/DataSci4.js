import React from "react";
import "../Css_files/DataSci4.css";

import curriculum from "../images/curriculum.jpg";
import training from "../images/handsonexp.jpg";
import projects from "../images/live projects.jpg";
import mentor from "../images/expert mentors.jpg";
import certificate from "../images/certification.jpg";
import placement from "../images/placement assistance.jpg";

const DataSci4 = () => {

  const features = [
    {
      img: curriculum,
      title: "Industry-Oriented Curriculum",
      desc: "Designed based on current industry requirements to make you job-ready."
    },
    {
      img: training,
      title: "Hands-on Practical Training",
      desc: "Work with real datasets and projects to gain practical experience."
    },
    {
      img: projects,
      title: "Live Projects",
      desc: "Build real-world projects that strengthen your portfolio."
    },
    {
      img: mentor,
      title: "Expert Mentors",
      desc: "Learn from experienced data science professionals."
    },
    {
      img: certificate,
      title: "Certification",
      desc: "Receive industry-recognized certification after course completion."
    },
    {
      img: placement,
      title: "Placement Assistance",
      desc: "Resume preparation, interview training, and job support."
    }
  ];

  return (
    <section className="ds-features-section">

      <div className="ds-features-wrapper">

        {/* SECTION TITLE */}
        <div className="ds-features-header">
          <h2>Course Features</h2>
          <p>
            Our Data Science program is designed to provide practical skills,
            industry exposure, and strong career opportunities.
          </p>
        </div>

        {/* FEATURES GRID */}
        <div className="ds-features-grid">

          {features.map((feature, index) => (
            <div key={index} className="ds-feature-card">

              {/* IMAGE */}
              <div className="ds-feature-img">
                <img src={feature.img} alt={feature.title} />
              </div>

              {/* TITLE */}
              <h3>{feature.title}</h3>

              {/* DESCRIPTION */}
              <p>{feature.desc}</p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default DataSci4;