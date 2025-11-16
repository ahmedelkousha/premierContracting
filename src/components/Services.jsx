import React from 'react'
import './Services.css'

const Services = () => {
  const services = [
    {
      icon: '🏗️',
      title: 'General Construction',
      description: 'Complete construction services from foundation to finish. We handle all aspects of your project with precision and care.'
    },
    {
      icon: '🔨',
      title: 'Renovations & Remodeling',
      description: 'Transform your space with our expert renovation services. Kitchen, bathroom, and whole-home remodeling solutions.'
    },
    {
      icon: '🏠',
      title: 'Residential Construction',
      description: 'Custom home building and residential projects. We bring your vision to life with quality craftsmanship.'
    },
    {
      icon: '🏢',
      title: 'Commercial Construction',
      description: 'Professional commercial construction services for offices, retail spaces, and industrial facilities.'
    },
    {
      icon: '⚡',
      title: 'Electrical & Plumbing',
      description: 'Licensed electricians and plumbers ready to handle all your electrical and plumbing needs.'
    },
    {
      icon: '🎨',
      title: 'Interior & Exterior Finishing',
      description: 'Complete finishing services including painting, flooring, siding, and custom trim work.'
    }
  ]

  return (
    <section id="services" className="services">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">
            Comprehensive contracting solutions for all your construction needs
          </p>
        </div>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services

