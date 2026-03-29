import React from "react";
import "../Css_files/DataInt3.css";

const DataInt3 = () => {
  return (
    <section className="why-pybot">
      <div className="why-container">

        {/* HEADER */}
        <div className="why-header">
          <h2>Why Choose Pybot Data Science Internship?</h2>
          <p>
            Discover what makes our internship program unique and industry-focused.
          </p>
        </div>

        {/* GRID */}
        <div className="why-grid">

          <div className="why-card">
            <span>📁</span>
            <h3>Real-Time Projects</h3>
            <p>Work on industry-level projects to gain practical experience.</p>
          </div>

          <div className="why-card">
            <span>👨‍🏫</span>
            <h3>Expert Mentorship</h3>
            <p>Learn from experienced professionals and industry experts.</p>
          </div>

          <div className="why-card">
            <span>🧠</span>
            <h3>Hands-on Learning</h3>
            <p>Focus on practical implementation rather than just theory.</p>
          </div>

          <div className="why-card">
            <span>📜</span>
            <h3>Certification</h3>
            <p>Get an industry-recognized certificate after completion.</p>
          </div>

          <div className="why-card">
            <span>💼</span>
            <h3>Placement Support</h3>
            <p>Guidance and support to help you land your first job.</p>
          </div>

          <div className="why-card">
            <span>🌐</span>
            <h3>Flexible Learning</h3>
            <p>Access online sessions and learn at your own pace.</p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default DataInt3;
