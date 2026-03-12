import React from 'react';
import './Covid-Sect.css';
import maskWoman from '/src/assets/IMAGE (16).png';
import phoneIcon from '/src/assets/IMAGE (2).svg';

const CovidSect = () => {
  return (
    <section className="covid-section">
      <div className="covid-container">
        
        <div className="covid-card">
          
          {/* Chap tomon: Rasm */}
          <div className="covid-image-box">
            <img 
              src={maskWoman} 
              alt="Covid Sanitization" 
              className="covid-img"
            />
          </div>

          {/* O'ng tomon: Matnlar va Tugmalar */}
          <div className="covid-content">
            <span className="covid-tag">
              COVID-19 SANITIZATION
            </span>
            <h2 className="covid-title">
              We follow guidelines to keep you safe from the COVID-19 virus
            </h2>
            <p className="covid-desc">
              Lobortis mattis odio leo eget mauris met aliquet semper molestie sollicitudin congue massa mauris lectus.
            </p>

            {/* Tugma va Aloqa */}
            <div className="covid-actions">
              <button className="btn-covid-quote">
                Get a free quote
              </button>
              
              <div className="phone-contact">
                <div className="phone-icon-circle">
                  <img src={phoneIcon} alt="phone" className="phone-icon-img" />
                </div>
                <div className="phone-text-box">
                  <span className="phone-label">Call us now</span>
                  <a href="#" className="phone-number">
                    (414) 567 - 2109
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CovidSect;