import './App.css'
import AboutSection from './components/AboutSection'
import ContactSection from './components/ContactSection'
import HeroSection from './components/HeroSection'
import ProjectsSection from './components/ProjectsSection'
import SiteHeader from './components/SiteHeader'
import SkillsSection from './components/SkillsSection'
import { portfolio } from './data/portfolio'
import { useThemePreference } from './hooks/useThemePreference'

function App() {
  const { theme, setTheme } = useThemePreference()

  return (
    <div className="site-shell">
      <SiteHeader
        name={portfolio.name}
        role={portfolio.role}
        monogram={portfolio.monogram}
        navigation={portfolio.navigation}
        email={portfolio.email}
        theme={theme}
        onThemeChange={setTheme}
      />
      <main id="main-content">
        <HeroSection name={portfolio.name} role={portfolio.role} monogram={portfolio.monogram} content={portfolio.hero} />
        <AboutSection
          content={portfolio.about}
          experience={portfolio.experience}
          education={portfolio.education}
          highlights={portfolio.highlights}
        />
        <SkillsSection groups={portfolio.skills} />
        <ProjectsSection projects={portfolio.projects} />
        <ContactSection
          name={portfolio.name}
          role={portfolio.role}
          monogram={portfolio.monogram}
          content={portfolio.contact}
          email={portfolio.email}
          socialLinks={portfolio.socialLinks}
        />
      </main>
    </div>
  )
}

export default App
