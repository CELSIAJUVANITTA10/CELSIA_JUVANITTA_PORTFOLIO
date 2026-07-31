import { education } from '../data/content.js'

export default function Education() {
  return (
    <section id="education">
      <div className="section-head">
        <div className="node"></div>
        <h2>Education</h2>
      </div>

      {education.map((e) => (
        <div className="edu-card" key={e.school}>
          <div className="edu-tag">{e.tag}</div>
          <div>
            <h3>{e.school}</h3>
            <div className="school">{e.course}</div>
            <div className="score">{e.score}</div>
          </div>
        </div>
      ))}
    </section>
  )
}
