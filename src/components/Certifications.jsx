import { certifications } from '../data/content.js'

export default function Certifications() {
  return (
    <section id="certifications">
      <div className="section-head">
        <div className="node"></div>
        <h2>Certifications</h2>
      </div>

      {certifications.map((c, i) => (
        <div className="list-item" key={i}>
          <p>{c.text}</p>
        </div>
      ))}
    </section>
  )
}
