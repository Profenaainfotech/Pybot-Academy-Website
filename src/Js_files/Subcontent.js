import React from 'react'
import"../Css_files/subcontent.css"
import img2 from "../images/Data processing-amico.png"
import { Link } from 'react-router-dom'
function Content1() {
  return (
    <div>
      
    <section class="about-section">
        <div class="about-container">
            <div class="about-content">
                <div class="about-header">
                    {/* <img src={img1} alt="Logo" class="logo"/>  */}
                    {/* <span class="about-badge"><i class="fas fa-edit"></i> About Us</span> */}
                </div>
                
                <h1 class="about-heading">Making your vision come true at  the basics.</h1>
                
                <p class="about-text">
                At <b>PYBOT</b>, we are committed to bringing your vision to life with excellence and innovation. With years of expertise in <strong> Data Science, Machine Learning, Artificial Intelligence</strong>, we have built a reputation for delivering high-quality solutions tailored to our clients’ needs.
                Our team of professionals is dedicated to ensuring <b>100% satisfaction</b> offering friendly support, and providing exclusive offers to help you achieve your goals seamlessly. We believe in creating lasting relationships through trust, transparency, and top-notch service.
                </p>
    
{/* 
                <div class="features">
                    <div class="feature"><span>1</span>  Book Demo Class</div>
                    <div class="feature"><span>2</span>  Get Trained By Industry Experienced Professionals</div>
                    <div class="feature"><span>3</span> Get Combo Offer Exclusively</div>
                    <div class="feature"><span>4</span> Get Placed</div>
                </div> */}

            <Link to="/blog" > <button class="discover-btn">Discover More</button> </Link>
            </div>

            <div class="about-image">
                <img src={img2} alt="Workers"/>
            </div>
        </div>
    </section>
    </div>
  )
}

export default Content1
