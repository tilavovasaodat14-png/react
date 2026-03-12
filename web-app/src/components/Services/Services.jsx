import React from "react";
import "./Services.css"; 
import icon1 from "../../assets/IMAGE (13).png";
import icon2 from "../../assets/IMAGE (14).png";
import icon3 from "../../assets/IMAGE (15).png";
import bgWoman from "../../assets/IMAGE (16).png";

const Services = () => {
  const serviceList = [
    {
      title: "House cleaning",
      desc: "Sagittis nibh scelerisque vitae eget vulputate sem elementum sed.",
      img: icon1,
    },
    {
      title: "Office cleaning",
      desc: "Sagittis nibh scelerisque vitae eget vulputate sem elementum sed.",
      img: icon2,
    },
    {
      title: "Industrial cleaning",
      desc: "Sagittis nibh scelerisque vitae eget vulputate sem elementum sed.",
      img: icon3,
    },
  ];

  return (
    <section id="services" className="services-section">
      <div className="services-container">
        
        {/* Sarlavha va Tugma qismi */}
        <div className="services-header">
          <h2 className="services-title">Our Services</h2>
          <button className="btn-outline">
            Explore services
          </button>
        </div>

        {/* Xizmatlar kartochkalari */}
        <div className="services-grid">
          {serviceList.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">
                <img src={service.img} alt={service.title} />
              </div>
              <h3 className="service-card-title">
                {service.title}
              </h3>
              <p className="service-card-desc">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Pastki qismdagi dekorativ rasm */}
      <div 
        className="services-bg"
        style={{
          backgroundImage: `url(${bgWoman})`
        }}
      />
    </section>
  );
};

export default Services;