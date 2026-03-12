import React from 'react';
import './Abaut.css'
import icon1 from '../../assets/IMAGE (10).png';
import icon2 from '../../assets/IMAGE (11).png';
import icon3 from '../../assets/IMAGE (12).png';

const About = () => {
  const steps = [
    {
      id: "1. Schedule online",
      desc: "Sagittis nibh scelerisque vitae egetolment vulputate sem elementum sed n.",
      img: icon1
    },
    {
      id: "2. Pay online easily",
      desc: "Vitae ut accumsan blandit ullamcorperolm suscipit dui gravida amet at nunc.",
      img: icon2
    },
    {
      id: "3. Get your house cleaned",
      desc: "Nunc maecenas sollicitudin metus tellus mattis sed porttitor cursus eleifend.",
      img: icon3
    }
  ];

  return (
    <section className="about-section">
      <div className="about-container">
        
        <h2 className="about-title">About Us</h2>
        <p className="about-subtitle">
          Sagittis nibh scelerisque vitae eget vulputate sem elementum sed neque nisi felis non ultrices massa id egestas quam velit pretium nu.
        </p>

        <div className="steps-grid">
          {steps.map((step, index) => (
            <div key={index} className="step-item">
              <div className="step-image-wrapper">
                <img src={step.img} alt={step.id} className="step-img" />
              </div>
              <h3 className="step-title">{step.id}</h3>
              <p className="step-description">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="about-actions">
          <button className="btn-primary">
            Get a free quote
          </button>
          <button className="btn-secondary">
            Explore services
          </button>
        </div>

      </div>
    </section>
  );
};

export default About;