import React from "react";
import "../Css_files/MouCards.css";

import img1 from "../images/mou11.jpg";
import img2 from "../images/mou12.jpg";
import img3 from "../images/mou13.jpeg";
import img4 from "../images/mou14.jpg";
import img5 from "../images/mou15.jpg";
import img6 from "../images/mou16.jpeg";
import img7 from "../images/mou17.png";
import img8 from "../images/mou18.png";
import img9 from "../images/mou19.png";
import img10 from "../images/mou20.jpg";
import img11 from "../images/mou21.jpg";
import img12 from "../images/mou22.jpg";
import img13 from "../images/mou23.jpg";
import img14 from "../images/mou24.jpeg";
import img15 from "../images/mou25.jpeg";
import img16 from "../images/mou26.jpeg";
import img17 from "../images/mou27.jpeg";


const mouData = [
  { img: img1, title: "Dr.Mahalingam group of Institutions", desc: "MOU Signed", date: "20 Nov 2022" },
  { img: img2, title: "SVS GROUP OF INSTITUTIONS", desc: "Placement & Career Development Drive", date: "Jan 2020" },
  { img: img3, title: "St. Peter's College of Engineering and Technology", desc: "Internship & Placement Collaboration", date: "Jan 2024" },
  { img: img4, title: "VSB College", desc: "MOU Signed", date: "Jan 2024" },
  { img: img5, title: "EASA College", desc: "Skill Development Training", date: "Jul 2025" },
  { img: img6, title: "NGM College", desc: "Academic Collaboration for Workshops", date: "May 2024" },
  { img: img7, title: "PA College of Engineering and Technology", desc: "National Level Go Kart Fest", date: "Mar 2020" },
  { img: img8, title: "NV Polytechnic College", desc: "Toppers Award Function", date: "Jul 2020" },
  { img: img9, title: "Hindustan Polytechnic College", desc: "Guest Lecturing", date: "Aug 2019" },
  { img: img10, title: "Bharath Deemed University Chennai", desc: "Guest Lecturing", date: "Aug 2025" },
  { img: img11, title: "NV Polytechnic College", desc: "Guest Lecturing", date: "Sep 2025" },
  { img: img12, title: "Rathinam College", desc: "Motivational Speech", date: "Sep 2025" },
  { img: img13, title: "Karpagam College of Engineering", desc: "MOU Signed", date: "Sep 2019" },
  { img: img14, title: "AVS College of Engineering and Technology", desc: "MOU Signed", date: "Sep 2018" },
  { img: img15, title: "Bannari Amman Institute of Technology", desc: "MOU Signed", date: "Sep 2019" },
  { img: img16, title: "Nachimuthu Polytechnic College", desc: "MOU Signed", date: "Sep 2019" },
  { img: img17, title: "PA College of Engineering and Technology", desc: "MOU Signed", date: "Sep 2019" }
];

function MouCards() {
  return (
    <>
    
      {/* HERO */}
      <section className="mou-hero">

        <div className="mou-hero-content">
          <h1 className="mou-title">Our MOU's Signed</h1>

          <p className="mou-subtitle">
            We proudly collaborate with top companies and institutions to
            provide hands-on training, internships, and placements.
          </p>
        </div>

      </section>


      {/* MOU CARDS */}
      <section className="mou-cards-section">

        <div className="mou-cards-container">

          {mouData.map((mou, index) => (

            <div className="mou-card" key={index}>

              <img src={mou.img} alt={mou.title} />

              <h3>{mou.title}</h3>

              <p>{mou.desc}</p>

              <p className="mou-date">Signed: {mou.date}</p>

            </div>

          ))}

        </div>

      </section>

    </>
  );
}

export default MouCards;