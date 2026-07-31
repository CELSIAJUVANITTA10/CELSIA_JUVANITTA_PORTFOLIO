import { useEffect, useState } from 'react'

export default function TraceLine() {
  const [metrics, setMetrics] = useState(null)
  const [fillPct, setFillPct] = useState(0)
  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    function measure() {
      const nodes = Array.from(document.querySelectorAll('.node'))
      if (nodes.length < 2) return
      const tops = nodes.map((n) => n.getBoundingClientRect().top + window.scrollY)
      setMetrics({ top: tops[0], bottom: tops[tops.length - 1] })
    }
    measure()
    // re-measure once fonts/layout settle
    const t = setTimeout(measure, 400)
    window.addEventListener('resize', measure)
    return () => {
      clearTimeout(t)
      window.removeEventListener('resize', measure)
    }
  }, [])

  useEffect(() => {
    if (!metrics || reduced) return
    function onScroll() {
      const y = window.scrollY + window.innerHeight * 0.4
      const { top, bottom } = metrics
      const pct = Math.min(1, Math.max(0, (y - top) / (bottom - top)))
      setFillPct(pct)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [metrics, reduced])

  if (!metrics) return null
  const height = metrics.bottom - metrics.top
  const displayPct = reduced ? 1 : fillPct

  return (
    <div className="trace-wrap" style={{ top: metrics.top, height }}>
      <div className="trace-track" />
      <div className="trace-fill" style={{ height: `${displayPct * 100}%` }} />
      {!reduced && (
        <div className="trace-dot" style={{ top: `${displayPct * 100}%` }} />
      )}
    </div>
  )
}
