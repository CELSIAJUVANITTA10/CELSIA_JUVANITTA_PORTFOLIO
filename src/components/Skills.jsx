import { skills } from '../data/content.js'

export default function Skills() {
  return (
    <section id="skills">
      <div className="section-head">
        <div className="node"></div>
        <h2>Skills &amp; Tools</h2>
      </div>

      <div className="skill-grid">
        {skills.map((block) => (
          <div className="skill-block" key={block.label}>
            <div className="label">{block.label}</div>
            <div className="skill-tags">
              {block.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
