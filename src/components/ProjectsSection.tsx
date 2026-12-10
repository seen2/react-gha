import type { Project } from '../data/portfolio'

interface ProjectsSectionProps {
  projects: Project[]
}

function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section className="projects-section page-section section-divider" id="projects" role="region" aria-labelledby="projects-heading">
      <div className="section-index"><span>03</span><span>Selected work</span></div>
      <div className="section-heading-row">
        <div>
          <p className="eyebrow">A few things made with care</p>
          <h2 id="projects-heading">Selected work<span className="hero-period" aria-hidden="true">.</span></h2>
        </div>
        <p className="section-aside">Three fictional project concepts show how real case studies can be presented. Replace the copy and imagery with your own.</p>
      </div>
      <div className="project-grid">
        {projects.map((project, index) => (
          <article className={`project-card project-card-${project.tone}`} key={project.title}>
            <div className="project-image-wrap">
              <img src={project.image} alt={project.imageAlt} loading="lazy" />
              <span className="project-number">0{index + 1}</span>
              <span className="project-arrow" aria-hidden="true">↗</span>
            </div>
            <div className="project-meta">
              <p>{project.category}</p>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default ProjectsSection