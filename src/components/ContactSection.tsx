import type { SocialLink } from '../data/portfolio'

interface ContactSectionProps {
  content: {
    eyebrow: string
    heading: string
    description: string
  }
  email: string
  socialLinks: SocialLink[]
}

function ContactSection({ content, email, socialLinks }: ContactSectionProps) {
  return (
    <>
      <section className="contact-section page-section" id="contact" aria-labelledby="contact-heading">
        <div className="section-index"><span>04</span><span>Say hello</span></div>
        <div className="contact-content">
          <p className="eyebrow">{content.eyebrow}</p>
          <h2 id="contact-heading">{content.heading}</h2>
          <a className="contact-email" href={`mailto:${email}`}>
            {email} <span aria-hidden="true">↗</span>
          </a>
          <p className="contact-note">{content.description}</p>
        </div>
        <div className="contact-side-mark" aria-hidden="true">AM</div>
      </section>

      <footer className="site-footer">
        <p>Sample content for an editable portfolio template.</p>
        <nav aria-label="Social links" className="social-links">
          {socialLinks.map((social) => (
            <a
              href={social.href}
              key={social.name}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${social.name} (opens in a new tab)`}
            >
              {social.name} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </nav>
      </footer>
    </>
  )
}

export default ContactSection