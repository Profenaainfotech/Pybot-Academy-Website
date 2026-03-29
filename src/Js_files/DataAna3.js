import React, { useEffect, useRef } from "react";
import "../Css_files/DataAna3.css";

import excel from "../images/exceltool.jpg";
import sql from "../images/sqltool.jpg";
import powerbi from "../images/powerbitool.jpg";
import python from "../images/pythontool.jpg";
import tableau from "../images/tableautool.jpg";
import statistics from "../images/statisticstool.jpg";

const DataAna3 = () => {

  const scrollRef = useRef();

  useEffect(() => {
    const scrollContainer = scrollRef.current;

    let scrollAmount = 0;

    const autoScroll = setInterval(() => {
      if (scrollContainer) {
        scrollContainer.scrollLeft += 1;
        scrollAmount += 1;

        // reset to start when end reached
        if (
          scrollAmount >=
          scrollContainer.scrollWidth - scrollContainer.clientWidth
        ) {
          scrollContainer.scrollLeft = 0;
          scrollAmount = 0;
        }
      }
    }, 20); // speed (smaller = faster)

    return () => clearInterval(autoScroll);
  }, []);

  const tools = [
    { img: excel, title: "Excel", desc: "Data cleaning and analysis." },
    { img: sql, title: "SQL", desc: "Query databases efficiently." },
    { img: powerbi, title: "Power BI", desc: "Interactive dashboards." },
    { img: python, title: "Python", desc: "Data analysis with libraries." },
    { img: tableau, title: "Tableau", desc: "Visualization tools." },
    { img: statistics, title: "Statistics", desc: "Data interpretation." }
  ];

  return (
    <section className="da-tools">

      <div className="da-tools-container">

        <div className="da-tools-header">
          <h2>Tools & Technologies</h2>
          <p>Industry tools used for data analysis and insights.</p>
        </div>

        <div className="da-tools-scroll" ref={scrollRef}>
          {tools.map((tool, index) => (
            <div key={index} className="da-tool-card">
              <div className="da-tool-img">
                <img src={tool.img} alt={tool.title} />
              </div>
              <h3>{tool.title}</h3>
              <p>{tool.desc}</p>
            </div>
          ))}
        </div>

      </div>

    </section>
  );
};

export default DataAna3;