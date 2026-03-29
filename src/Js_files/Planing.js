import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../Css_files/planning.css";
import img1 from "../images/pybot5.jpg";
import img2 from "../images/gallery3.jpg";
import img3 from "../images/pybot7.jpeg";
import img4 from "../images/pybot-gall1 (1).png";
import { Link } from "react-router-dom";

const Planning = () => {
  return (
    <div className="home-planning">
      {/* FULL WIDTH BACKGROUND */}
      <div className="container-fluid home-planning-container">
        
        {/* CENTERED CONTENT */}
        <div className="home-planning-inner">
          <div className="row align-items-center">

            {/* IMAGE SECTION */}
            <div className="col-lg-6 d-flex justify-content-center">
              <div className="home-image-grid">
                {[img1, img2, img3, img4].map((image, index) => (
                  <div key={index} className="home-image-box shadow-lg">
                    <img
                      src={image}
                      alt={`Gallery ${index + 1}`}
                      onMouseOver={(e) =>
                        (e.currentTarget.style.transform = "scale(1.1)")
                      }
                      onMouseOut={(e) =>
                        (e.currentTarget.style.transform = "scale(1)")
                      }
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* CONTENT SECTION */}
            <div className="col-lg-6 text-center text-lg-start">
              <h4>ARE YOU READY TO</h4>
              <h1>
                Grow Your <span>Career</span>
              </h1>

              <p className="home-wording">
                Passionately looking forward to achieve success in Data Science career?
                <br />
                Knock at our door to experience first-rate class training. Our customer
                <br />
                support professionals are willingly waiting to clear all your queries and
                <br />
                doubts regarding the courses that we offer.
              </p>

              <div className="d-flex flex-column flex-md-row gap-3 home-feature">
                <div>
                  <span>✔</span> <strong>career to data science</strong>
                  <p>Learn programming languages relevant to data science</p>
                </div>

                <div>
                  <span>✔</span> <strong>artificial Learnings</strong>
                  <p>
                    AI focus on driving innovation <br />
                    in developing advanced algorithms and new techniques.
                  </p>
                </div>
              </div>

              <ul className="list-unstyled home-list">
                <li>✔ Discover what is artificial intelligence careers you can pursue</li>
                <li>✔ Teams to test theoretical ideas in practical scenarios</li>
                <li>✔ Focused on growth and measurable Career results</li>
              </ul>

              <Link to="/about">
                <button className="home-custom-button mt-3">
                  MORE ABOUT US →
                </button>
              </Link>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Planning;
