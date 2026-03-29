import React, { useEffect, useState } from 'react';
import '../Css_files/ML_intern1.css';

const ML_Internship1 = () => {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  return (
    <div className={`container ${animate ? '' : ''}`}>
      <div className="highlight-bar"></div>
      <h1 className="heading">ABOUT MACHINE LEARNING INTERNSHIP</h1>
      <p className="paragraph">
        Internships Programs serve as a prologue to the professional life of an individual and are provided to make the candidates aware, well in advance about the working methods of the real world. Through an internship program, an individual will get an exposure to the corporate atmosphere, before starting a career. An individual is well-equipped with the industry knowledge and is further able to leverage this knowledge towards practical application. The demand for professionals skilled in Data Science is increasing day by day. According to a report by KDNuggets, 88 per cent of the Data Scientists are found to have a master’s degree and 46% possess PhDs, a very strong educational background is usually required for gaining an in-depth knowledge required to become a Data Scientist.
      </p>
      <p className="paragraph">
        DataMites internships offer a clear view of the corporate way of working and is designed solely to educate the candidates about the relevance of applying data science to solve real-world problems. It will prove as a stepping stone towards a career in data science and helps a candidate to know the expectations of the work standards, companies look for.
      </p>
    </div>
  );
};

export default ML_Internship1;
