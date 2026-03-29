import React, { useState } from "react";
import "../Css_files/Contact_content.css";

const ContactContent = () => {
  const [fileName, setFileName] = useState("No file chosen");
  const [result, setResult] = useState("");

  const handleFileChange = (event) => {
    if (event.target.files.length > 0) {
      setFileName(event.target.files[0].name);
    } else {
      setFileName("No file chosen");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setResult("Submitting...");

    const formData = new FormData(event.target);
    formData.append("access_key", "d15612b3-bf3d-4658-a3bd-ee397d9d59da");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        event.target.reset();
        setFileName("No file chosen");
        setResult("Form Submitted Successfully!");
        setTimeout(() => {
          setResult("");
        }, 2000);
      } else {
        setResult(data.message);
      }
    } catch (error) {
      setResult("Something went wrong. Please try again.");
      console.error(error);
    }
  };

  return (
    <div className="contact-container">
      <div className="contact-wrapper">
        <div className="contact-info fade-in">
          <h2 className="contact-title">Get in Touch</h2>
          <p className="contact-description">
            Let's build something amazing together! Contact us to start a
            conversation about your web development project.
          </p>
          <div className="contact-details">
            <div className="contact-item">
              <span className="icon">📍</span>
              <div>
                <h3>Head Quarters</h3>
                <p>
                No 14 , First floor, Agni Amman Complex, Bus stand, Raja Mill Rd, backside, Pollachi, Tamil Nadu 642001
                </p>
              </div>
            </div>
            <div className="contact-item">
              <span className="icon">📞</span>
              <div>
                <h3>Contact Number</h3>
                <p>+91 9345794514</p>
              </div>
            </div>
            <div className="contact-item">
              <span className="icon">✉️</span>
              <div>
                <h3>Contact Mail ID</h3>
                <p>pybotrobotics@gmail.com</p>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-box slide-up">
          <h2 className="contact-title1">Send a Message</h2>
          <form
            className="contact-form"
            onSubmit={handleSubmit}
            encType="multipart/form-data"
          >
            <div className="input-group">
              <input
                type="text"
                placeholder="First Name"
                className="input-field"
                name="first_name"
                required
              />
            </div>
            <div className="input-group">
              <input
                type="text"
                placeholder="Last Name"
                className="input-field"
                name="last_name"
                required
              />
            </div>
            <div className="input-group">
              <input
                type="email"
                placeholder="Email"
                className="input-field"
                name="email"
                required
              />
            </div>
            <div className="input-group">
              <input
                type="tel"
                placeholder="Phone Number"
                className="input-field"
                name="phone"
                required
              />
            </div>
            <textarea
              placeholder="What do you have in mind?"
              className="input-field textarea"
              rows="5"
              name="message"
              required
            ></textarea>

            <button className="submit-button" type="submit">
              Submit
            </button>
            {result && <p className="submission-result">{result}</p>}
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactContent;
