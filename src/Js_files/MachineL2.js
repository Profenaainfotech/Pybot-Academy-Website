import React from "react";
import "../Css_files/MachineL2.css";

const MachineL2 = () => {
  return (
    <section className="ml2-about">
      <div className="ml2-container">

        {/* LEFT CONTENT */}
        <div className="ml2-left">
          <h2>
            Learn the Power of <span>Machine Learning</span>
          </h2>

          <p>
            Machine Learning enables systems to automatically learn and improve 
            from experience without being explicitly programmed. It is widely 
            used in real-world applications like recommendation systems, fraud 
            detection, and predictive analytics.
          </p>

          <p>
            This course helps you understand core concepts, build models, and 
            apply machine learning techniques using real datasets and tools 
            used by industry professionals.
          </p>

         
        </div>

        {/* RIGHT CONTENT */}
        <div className="ml2-right">

          <div className="ml2-feature">
            <div className="ml2-icon">📊</div>
            <div>
              <h4>Data Analysis</h4>
              <p>Understand and process real-world datasets effectively.</p>
            </div>
          </div>

          <div className="ml2-feature">
            <div className="ml2-icon">🤖</div>
            <div>
              <h4>Model Building</h4>
              <p>Create predictive models using ML algorithms.</p>
            </div>
          </div>

          <div className="ml2-feature">
            <div className="ml2-icon">📈</div>
            <div>
              <h4>Prediction</h4>
              <p>Make accurate predictions using trained models.</p>
            </div>
          </div>

          <div className="ml2-feature">
            <div className="ml2-icon">⚙️</div>
            <div>
              <h4>Real Applications</h4>
              <p>Apply ML concepts to real-time industry projects.</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default MachineL2;
