import React from 'react'
import './About.css'

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2 className="section-title">About Premier Contracting</h2>
            <p className="about-description">
              With over 20 years of experience in the construction industry, 
              Premier Contracting has established itself as a trusted name in 
              quality construction and remodeling services. We pride ourselves 
              on delivering exceptional results that exceed our clients' expectations.
            </p>
            <p className="about-description">
              Our team of skilled professionals brings expertise, dedication, 
              and attention to detail to every project. From small renovations 
              to large-scale commercial construction, we approach each job with 
              the same commitment to excellence.
            </p>
            
            <div className="about-stats">
              <div className="stat-item">
                <div className="stat-number">500+</div>
                <div className="stat-label">Projects Completed</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">20+</div>
                <div className="stat-label">Years Experience</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">100%</div>
                <div className="stat-label">Client Satisfaction</div>
              </div>
            </div>
          </div>
          
          <div className="about-image">
            <div className="image-placeholder">
              <span>🏗️</span>
              <p>Construction Excellence</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

