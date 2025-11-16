import React from 'react'
import './Hero.css'

const Hero = () => {
  const handleScrollTo = (e, targetId) => {
    e.preventDefault()
    const element = document.getElementById(targetId)
    if (element) {
      const headerOffset = 80
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  return (
    <section id="home" className="hero">
      <div className="hero-overlay"></div>
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">
            Building Excellence,<br />
            One Project at a Time
          </h1>
          <p className="hero-subtitle">
            Professional contracting services with over 20 years of experience.
            From residential renovations to commercial construction, we deliver
            quality craftsmanship on every project.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={(e) => handleScrollTo(e, 'contact')}>
              Get Free Quote
            </button>
            <a href="#projects" className="btn btn-secondary" onClick={(e) => handleScrollTo(e, 'projects')}>
              View Our Work
            </a>
          </div>
        </div>
      </div>
      <div className="hero-scroll-indicator">
        <span>Scroll Down</span>
        <div className="scroll-arrow"></div>
      </div>
    </section>
  )
}

export default Hero

