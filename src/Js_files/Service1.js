import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../Css_files/Service1.css';

function Service1() {
  return (
    <section className='Services py-3'>
      <div className="container-fluid py-3">
        <div className="row text-center">
          <h2 className="col-12 display-6 fw-bold mb-3 animate__animated animate__fadeInDown">Services</h2>
          <div className="col-12 d-flex align-items-center justify-content-center">
            <i className="bx bx-gift display-4 me-2 animate__animated animate__bounceIn"></i>
            <h3 className="fw-semibold animate__animated animate__fadeInUp">Make Success for Future</h3>
          </div>
        </div>
        <p className="text-center text-muted mt-2 px-3 animate__animated animate__zoomIn">
        “Offline Classes and Placements, Job Ready Program, Internship with Certificate. Data science offline course, Internship, Placements, Projects, Internship Opportunity.<br></br> Resume Preparation. Classroom Training. Career Guidance.” 


        </p>
      </div>
    </section>
  );
}

export default Service1;