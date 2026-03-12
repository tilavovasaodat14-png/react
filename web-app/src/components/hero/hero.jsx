import React from 'react';
import './Hero.css'; 
import rasm from '/src/assets/IMAGE (1).svg';
import tel from '/src/assets/IMAGE (2).svg';

function Hero() {
    return (
        <section id="home" className="hero-section">
            <div className="hero-container">
                <div className="hero-flex">
                    
                    <div className="hero-content">
                        <h1 className="hero-title">
                            Quality cleaning <br className="hidden md:block" /> for your home
                        </h1>
                        
                        <p className="hero-description">
                            Condimentum mauris sit cursus amet id non neque pharetra nulla ornare sed 
                            facilisis senectus dapibus nibh ultrices eget suscipit aliquet et nulla magna lacus penatibus.
                        </p>
                        
                        <div className="hero-actions">
                            <button className="btn-quote">
                                Get a free quote
                            </button>
                            
                            <div className="contact-box">
                                <div className="phone-icon-wrapper">
                                    <img src={tel} alt="phone" className="w-7 h-7" />
                                </div>
                                <div className="phone-text">
                                    <span className="call-us-label">Call us now</span>
                                    <a href="tel:4145672109" className="phone-number">
                                        (414) 567 - 2109
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="hero-image-wrapper">
                        <img 
                            className="main-hero-img" 
                            src={rasm} 
                            alt="Professional Cleaning Service" 
                        />
                    </div>

                </div>
            </div>
        </section>
    );
}

export default Hero;