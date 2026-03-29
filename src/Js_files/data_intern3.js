import React, { useEffect, useState } from 'react';
import '../Css_files/data_intern3.css';

const DataInternship3 = () => {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  return (
    <div className={`internship-container ${animate ? 'fade-in' : ''}`}>
      <h1>Why Pybot Internship?</h1>

      <div className="internship-section">
        <h2>Learn in the process of the job</h2>
        <p>
          You can enhance your knowledge, with regards to the application of the data science concepts in the process of doing the job.
          Address real-world data problems and apply various statistical tools to solve them. Learn in the process of working and find solutions that can become global.
        </p>
      </div>

      <div className="internship-section">
        <h2>Gain Industry Exposure</h2>
        <p>
          Gain knowledge of working in a corporate setting, opportunity to come up with innovative ideas. Also, become knowledgeable about the expected corporate standards.
          It will help in leveraging the experiences in the first years of your career.
        </p>
      </div>

      <div className="internship-section">
        <h2>White Paper Publishing</h2>
        <p>
          Projects done exceptionally well shall be published as internship papers with the intern as the author. Get your internship papers published, with you as the author.
          This helps in further value addition, especially while attending job interviews.
        </p>
      </div>

      <div className="internship-section">
        <h2>Get Certified</h2>
        <p>
          After the completion of the internship, you will get a certificate from DataMites, along with an experience letter.
          The details of the project and the contributions done by you will be mentioned.
        </p>
      </div>
    </div>
  );
};

export default DataInternship3;
