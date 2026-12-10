interface SkillsSectionProps {
  groups: { name: string; items: string[] }[]
}

function SkillsSection({ groups }: SkillsSectionProps) {
  return (
    <section className="skills-section page-section section-divider" id="skills" aria-labelledby="skills-heading">
      <div className="section-index"><span>02</span><span>Capabilities</span></div>
      <div className="section-heading-row">
        <div>
          <p className="eyebrow">What goes in the toolkit</p>
          <h2 id="skills-heading">A broad toolkit,<br />used with intention.</h2>
        </div>
        <p className="section-aside">Good projects need more than a stack. Here’s a sample mix of thinking, design, and hands-on craft.</p>
      </div>
      <div className="skill-groups">
        {groups.map((group, index) => (
          <article className="skill-group" key={group.name}>
            <span className="skill-index">0{index + 1}</span>
            <h3>{group.name}</h3>
            <ul>
              {group.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export default SkillsSection