import { useEffect, useState } from 'react'
import { terminalLines } from '../data/content.js'

export default function Terminal() {
  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const [lineIdx, setLineIdx] = useState(0)
  const [text, setText] = useState(reduced ? terminalLines[0] : '')
  const [phase, setPhase] = useState('typing')

  useEffect(() => {
    if (reduced) return
    const full = terminalLines[lineIdx]
    let timeout

    if (phase === 'typing') {
      if (text.length < full.length) {
        timeout = setTimeout(() => setText(full.slice(0, text.length + 1)), 38)
      } else {
        timeout = setTimeout(() => setPhase('pausing'), 1300)
      }
    } else if (phase === 'pausing') {
      timeout = setTimeout(() => setPhase('deleting'), 150)
    } else if (phase === 'deleting') {
      if (text.length > 0) {
        timeout = setTimeout(() => setText(full.slice(0, text.length - 1)), 16)
      } else {
        setLineIdx((i) => (i + 1) % terminalLines.length)
        setPhase('typing')
      }
    }
    return () => clearTimeout(timeout)
  }, [text, phase, lineIdx, reduced])

  return (
    <div className="terminal" aria-live="polite">
      <span className="terminal-text">{text}</span>
      <span className="terminal-cursor">|</span>
    </div>
  )
}
