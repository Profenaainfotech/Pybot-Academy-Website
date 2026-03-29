import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "../Css_files/Testimonial.css"; 
import img from "../images/Face4.png"; 
import img1 from "../images/Face5.png";
import img2 from "../images/Face6.png";
import img3 from "../images/Face2.png";
import img4 from "../images/Face1.png"

const testimonials = [
  {
    name: "Lokesh",
    image: img, 
    review: "Everything here is just awesome. The trainers, the quality of training, the approach of training.",
  },
  {
    name: "Kaviya",
    image: img1,
    review: "The trainers are really supportive.",
  },
  {
    name: "Vanitha",
    image: img2,
    review: "Great learning experience, highly recommended!",
  },
  {
    name: "Mohammed Irshad",
    image: img3,
    review: "Amazing courses with hands-on experience!",
  },
  {
    name: "Rujesh Kumar",
    image: img4,
    review: "The best training platform I have experienced so far.",
  },
];

const Testimonial = () => {
  return (
    <div className="testimonial-container">
      <h2 className="testimonial-heading">Customer Reviews</h2>
      <div className="testimonial-slider">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={20}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop={true}
        >
          {testimonials.map((testimonial, index) => (
            <SwiperSlide key={index} className="testimonial-card">
              <div className="testimonial-content">
                <img src={testimonial.image} alt={testimonial.name} className="testimonial-img" />
                <h3 className="testimonial-name">{testimonial.name}</h3>
                <div className="testimonial-stars">{"⭐".repeat(5)}</div>
                <p className="testimonial-review">{testimonial.review}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default Testimonial;
