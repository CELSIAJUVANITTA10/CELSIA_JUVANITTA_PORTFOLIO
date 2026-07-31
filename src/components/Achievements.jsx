import { achievements } from '../data/content.js'

export default function Achievements() {
  return (
    <section id="achievements">
      <div className="section-head">
        <div className="node"></div>
        <h2>Achievements</h2>
      </div>

      {achievements.map((a) => (
        <div className="list-item" key={a.tag}>
          <div className="yr">{a.tag}</div>
          <p>{a.text}</p>
        </div>
      ))}
    </section>
  )
}
