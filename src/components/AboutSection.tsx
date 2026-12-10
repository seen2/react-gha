interface AboutSectionProps {
  content: {
    eyebrow: string
    heading: string
    paragraphs: string[]
  }
  highlights: { value: string; label: string }[]
}

function AboutSection({ content, highlights }: AboutSectionProps) {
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
          <div className="highlight-list" aria-label="Template highlights">
            {highlights.map((highlight) => (
              <div className="highlight-item" key={highlight.label}>
                <strong>{highlight.value}</strong>
                <span>{highlight.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection