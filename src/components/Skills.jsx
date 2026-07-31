import { useEffect, useRef } from 'react'

const GROUPS = [
  {
    title: 'Frontend',
    items: [
      ['React.js', 95],
      ['JavaScript / HTML / CSS', 92],
      ['Tailwind / Bootstrap', 80],
      ['GSAP / Framer Motion', 75],
    ],
  },
  {
    title: 'CMS & Commerce',
    items: [
      ['WordPress / Elementor', 96],
      ['WooCommerce', 88],
      ['PHP', 70],
    ],
  },
  {
    title: 'Tools & Data',
    items: [
      ['Git / GitHub', 85],
      ['MySQL / SQLite', 78],
      ['AI-assisted Dev', 82],
    ],
  },
]

function SkillItem({ name, pct }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && el.classList.add('in')),
      { threshold: 0.3 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div className="skill-item" ref={ref} style={{ '--pct': `${pct}%` }}>
      <div className="row"><span>{name}</span><span className="mono">{pct}%</span></div>
      <div className="bar"><span></span></div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills">
      <div className="section-head">
        <span className="section-num mono">02</span>
        <h2>Skills</h2>
        <div className="section-line"></div>
      </div>
      <div className="skills-grid">
        {GROUPS.map((g) => (
          <div className="skill-card" key={g.title}>
            <h3>{g.title}</h3>
            {g.items.map(([name, pct]) => (
              <SkillItem key={name} name={name} pct={pct} />
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
