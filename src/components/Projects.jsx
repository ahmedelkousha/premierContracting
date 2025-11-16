import React from 'react'
import './Projects.css'

const Projects = () => {
  const projects = [
    {
      title: 'Modern Home Renovation',
      category: 'Residential',
      description: 'Complete home transformation with modern design elements'
    },
    {
      title: 'Commercial Office Complex',
      category: 'Commercial',
      description: 'Multi-story office building with state-of-the-art facilities'
    },
    {
      title: 'Kitchen Remodel',
      category: 'Renovation',
      description: 'Luxury kitchen renovation with custom cabinetry'
    },
    {
      title: 'Retail Space Buildout',
      category: 'Commercial',
      description: 'Complete retail space construction and finishing'
    },
    {
      title: 'Bathroom Renovation',
      category: 'Residential',
      description: 'Spa-like bathroom renovation with premium fixtures'
    },
    {
      title: 'Industrial Warehouse',
      category: 'Commercial',
      description: 'Large-scale warehouse construction project'
    }
  ]

  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Our Projects</h2>
          <p className="section-subtitle">
            Showcasing our finest work and successful project completions
          </p>
        </div>
        
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-image">
                <div className="project-overlay">
                  <span className="project-category">{project.category}</span>
                </div>
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects

