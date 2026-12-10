interface HeroSectionProps {
  name: string
  role: string
  content: {
    eyebrow: string
    headline: string
    introduction: string
    image: string
    imageAlt: string
  }
}

function HeroSection({ name, role, content }: HeroSectionProps) {
  return (
    <section className="hero-section page-section" id="home" aria-labelledby="hero-heading">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-mark" aria-hidden="true" />{content.eyebrow}</p>
        <h1 id="hero-heading">{name}<span className="hero-period" aria-hidden="true">.</span></h1>
        <h2 className="hero-headline">{content.headline}</h2>
        <p className="hero-role">{role} <span aria-hidden="true">/</span> digital maker</p>
        <p className="hero-introduction">{content.introduction}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">Explore the work <span aria-hidden="true">↘</span></a>
          <a className="text-link" href="#about">A little about me <span aria-hidden="true">→</span></a>
        </div>
      </div>

      <figure className="hero-visual">
        <img src={content.image} alt={content.imageAlt} fetchPriority="high" />
        <figcaption className="portrait-caption">
          <span>01 / 05</span>
          <span>Sample profile image</span>
        </figcaption>
        <span className="hero-stamp" aria-hidden="true">AM</span>
      </figure>

      <a className="scroll-cue" href="#about"><span aria-hidden="true">↓</span> Scroll to explore</a>
    </section>
  )
}

export default HeroSection