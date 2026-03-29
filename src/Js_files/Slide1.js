import React from "react";
import "../Css_files/Slide1.css";
import slide1 from "../images/background-image2.jpg";
import slide2 from "../images/background-image2.jpg";
import slide3 from "../images/background-image2.jpg";
import { Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
const slides = [
  { id: 1, image: slide1, title: "Grow Your Career", subtitle: "Welcome to Pybot AI & Data Science" },
  { id: 2, image: slide2, title: "We Are Your Best Solution", subtitle: "Welcome to Pybot AI & Data Science" },
  { id: 3, image: slide3, title: "We provide Best Training Courses", subtitle: "Welcome to Pybot AI & Data Science" },
];

const Slide1 = () => {
  return (
    <section>
      <div id="carouselExampleControls" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">
          {slides.map((slide, index) => (
            <div key={slide.id} className={`carousel-item ${index === 0 ? "active" : ""}`}>
              <img src={slide.image} className="d-block w-100" alt={`Slide ${slide.id}`} />
              <div className="overlay-content">
                <div className="content1">{slide.subtitle}</div>
                <div className="content2"><h1>{slide.title}</h1></div>
                <div className="content3">
                  <p>
                   We offer specialization courses under disciplines like Data Science, Machine Learning,  Deep Learning and Artificial Intelligence qualitative training at cost-effective 
                   rates has made us a successful training provider.
                  </p>
                </div>
                <div>
               <Link to="/about"> <button class="learn-btn">Learn More </button> </Link>
                 </div>
              </div>
            </div>
          ))}
        </div>

        <button className="carousel-control-prev custom-prev" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        </button>
        <button className="carousel-control-next custom-next" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
        </button>
      </div>
    </section>
  );
};

export default Slide1;