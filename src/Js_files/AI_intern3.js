import React, { useEffect, useState } from 'react';
import '../Css_files/AI_intern3.css';

// IMPORT IMAGES
import img1 from '../images/aiimg1.jpg';
import img2 from '../images/aiimg2.jpg';
import img3 from '../images/aiimg3.jpg';
import img4 from '../images/aiimg4.jpg';

const AI_Internship3 = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(true);
  }, []);

  const data = [
    {
      img: img1,
      title: "Learn While Working",
      desc: "Apply data science concepts in real-time projects and solve practical problems using industry tools."
    },
    {
      img: img2,
      title: "Industry Exposure",
      desc: "Understand corporate workflows and gain real-world professional experience."
    },
    {
      img: img3,
      title: "White Paper Publishing",
      desc: "Publish your projects as research papers and strengthen your portfolio."
    },
    {
      img: img4,
      title: "Certification",
      desc: "Receive internship certificate and experience letter after completion."
    }
  ];

  return (
    <section className={`internship-modern ${show ? 'active' : ''}`}>

      <div className="header">
        <h1>Why Choose PYBOT Internship?</h1>
        <p>Practical learning with real-world experience</p>
      </div>

      <div className="card-grid">
        {data.map((item, index) => (
          <div className="card" key={index}>
            <div className="card-img">
              <img src={item.img} alt={item.title} />
            </div>
            <div className="card-content">
              <h2>{item.title}</h2>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};

export default AI_Internship3;