import { projects } from '../data/content.js'

export default function Projects() {
  return (
    <section id="projects">
      <div className="section-head">
        <div className="node"></div>
        <h2>Projects</h2>
      </div>

      {projects.map((p) => (
        <div className="proj" key={p.id}>
          <div className="proj-id">
            P<b>{p.id}</b>
          </div>
          <div>
            <h3>{p.title}</h3>
            <div className="role">{p.role}</div>
            {p.points.map((pt, i) => (
              <p key={i}>{pt}</p>
            ))}
            <div className="stack">
              {p.stack.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </section>
  )
}
