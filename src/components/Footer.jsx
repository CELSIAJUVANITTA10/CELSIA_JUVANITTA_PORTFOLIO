import { profile } from '../data/content.js'

export default function Footer() {
  const { contact } = profile

  return (
    <footer id="contact">
      <div className="eyebrow">Get in touch</div>
      <h2 style={{ fontSize: 28, marginBottom: 18 }}>Let's build something intelligent.</h2>
      <div className="contact-row">
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
        <a href={`tel:${contact.phone}`}>{contact.phone}</a>
        <a href={contact.leetcode} target="_blank" rel="noreferrer">LeetCode</a>
        <a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a href={contact.github} target="_blank" rel="noreferrer">GitHub</a>
      </div>
      <div className="fine">
        Salem, Tamil Nadu · B.E. Electronics and Communication, Bannari Amman Institute of Technology
      </div>
    </footer>
  )
}
