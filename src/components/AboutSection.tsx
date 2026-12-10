interface AboutSectionProps {
  content: {
    eyebrow: string
    heading: string
    paragraphs: string[]
  }
  experience: {
    employer: string
    employerUrl: string
    title: string
    period: string
    projects: string[]
  }[]
  education: {
    degree: string
    institution: string
    institutionUrl: string
    period: string
  }[]
  highlights: { value: string; label: string }[]
}

function AboutSection({ content, experience, education, highlights }: AboutSectionProps) {
  return (
    <section className="about-section page-section section-divider" id="about" aria-labelledby="about-heading">
      <div className="section-index"><span>01</span><span>About</span></div>
      <div className="about-layout">
        <div className="about-heading-block">
          <p className="eyebrow">{content.eyebrow}</p>
          <h2 id="about-heading">{content.heading}</h2>
        </div>
        <div className="about-copy">
          {content.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <div className="highlight-list" aria-label="Professional focus">
            {highlights.map((highlight) => (
              <div className="highlight-item" key={highlight.label}>
                <strong>{highlight.value}</strong>
                <span>{highlight.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="resume-layout">
        <section className="resume-block" aria-labelledby="experience-heading">
          <h3 id="experience-heading">Experience</h3>
          <ol className="experience-list">
            {experience.map((entry) => (
              <li className="experience-entry" key={entry.employer}>
                <div className="experience-heading">
                  <h4><a href={entry.employerUrl} target="_blank" rel="noopener noreferrer">{entry.employer}</a></h4>
                  <span>{entry.period}</span>
                </div>
                <p className="experience-title">{entry.title}</p>
                <ul className="experience-projects">
                  {entry.projects.map((project) => <li key={project}>{project}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </section>
        <section className="resume-block education-block" aria-labelledby="education-heading">
          <h3 id="education-heading">Education</h3>
          {education.map((entry) => (
            <article className="education-entry" key={`${entry.institution}-${entry.period}`}>
              <p className="education-period">{entry.period}</p>
              <h4>{entry.degree}</h4>
              <a href={entry.institutionUrl} target="_blank" rel="noopener noreferrer">{entry.institution}</a>
            </article>
          ))}
        </section>
      </div>
    </section>
  )
}

export default AboutSection