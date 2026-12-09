import './App.css'

const navItems = ['Home', 'About', 'Skills', 'Projects']

const technologies = [
  { name: 'JavaScript', label: 'JS', className: 'js' },
  { name: 'HTML5', label: '5', className: 'html' },
  { name: 'CSS3', label: '3', className: 'css' },
  { name: 'React', label: 'React', className: 'react' },
  { name: 'Python', label: 'Py', className: 'python' },
  { name: 'Node.js', label: 'JS', className: 'node' },
  { name: 'Vite', label: 'V', className: 'vite' },
]

function App() {
  return (
    <main className="portfolio">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Dev portfolio home">
          <span className="brand-mark">H</span>
          <span className="brand-name">Dev</span>
        </a>

        <nav className="navigation" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a className={item === 'Home' ? 'active' : ''} href={`#${item.toLowerCase()}`} key={item}>
              {item}
            </a>
          ))}
        </nav>

        <a className="hire-button" href="mailto:hello@example.dev">
          <span aria-hidden="true">⌂</span>
          Hire me
        </a>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="greeting">Hello <span aria-hidden="true">👋</span></p>
          <h1>I'm a web<br />Developer</h1>
          <p className="role">I build things for web</p>

          <div className="social-row" aria-label="Social links">
            <a href="#github" aria-label="GitHub">gh</a>
            <a href="#linkedin" aria-label="LinkedIn">in</a>
            <a href="#twitter" aria-label="Twitter">t</a>
            <a href="#dribbble" aria-label="Dribbble">dr</a>
          </div>

          <div className="stats">
            <div className="stat"><strong>3</strong><span>Years of<br />Experience</span></div>
            <div className="stat"><strong>12</strong><span>Projects completed<br />around the world</span></div>
            <div className="tech-list" aria-label="Technologies">
              {technologies.map((tech) => (
                <span className={`tech ${tech.className}`} title={tech.name} key={tech.name}>{tech.label}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="portrait" aria-label="Portrait of a developer">
          <div className="portrait-glow" />
          <img
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=90"
            alt="Developer portrait"
          />
          <div className="code-chip code-left">&lt;/&gt;</div>
          <div className="code-chip code-right">&lt;?&gt;</div>
        </div>
      </section>

      <section className="showcase" aria-label="Portfolio highlights">
        <article className="project-card card-purple" />
        <article className="project-card card-mint" />
        <article className="project-card card-pale" />
        <article className="project-card card-white" />
      </section>
    </main>
  )
}

export default App
