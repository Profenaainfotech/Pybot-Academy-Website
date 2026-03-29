import React from 'react';
import '../Css_files/summer_intern1.css';
import internImage from '../images/pybot-summer.jpeg';

const SummerInternCard = () => {
  return (
    <div className="intern-card-container">
      <div className="intern-card-text">
        <h4 className="intern-card-subtitle">JOIN US</h4>
        <h1 className="intern-card-title">Intern with PYBOT</h1>
        <p className="intern-card-description">
          PYBOT makes it possible for you to achieve your fullest potential. We nurture our talent,
          and equip them to contribute to the creation of a better future. With exciting
          opportunities across a breadth of domains and industries, we encourage you to take the
          initial steps toward a fulfilling career with us.
        </p>
      </div>
      <div className="intern-card-image-wrapper">
        <img src={internImage} alt="Intern at TCS" className="intern-card-image" />
      </div>
    </div>
  );
};

export default SummerInternCard;
