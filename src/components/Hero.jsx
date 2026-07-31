import { profile } from '../data/content.js'
import Terminal from './Terminal.jsx'

export default function Hero() {
  const { name, eyebrow, role, pitch, meta, contact } = profile
  const [firstName, ...rest] = name.split(' ')

  return (
    <div className="hero" id="top">
      <div className="eyebrow">{eyebrow}</div>
      <h1>
        {firstName} <span>{rest.join(' ')}</span>
      </h1>
      <div className="role">{role}</div>
      <p className="pitch">{pitch}</p>

      <Terminal />

      <div className="hero-meta">
        {meta.map((m) => (
          <div className="chip" key={m.label}>
            {m.value ? (
              <>
                {m.label} <b>{m.value}</b>
              </>
            ) : (
              m.label
            )}
          </div>
        ))}
      </div>

      <div className="contact-row">
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
        <a href={`tel:${contact.phone}`}>{contact.phone}</a>
        <a href={contact.leetcode} target="_blank" rel="noreferrer">LeetCode</a>
        <a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a href={contact.github} target="_blank" rel="noreferrer">GitHub</a>
      </div>
    </div>
  )
}
