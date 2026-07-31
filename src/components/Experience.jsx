const TIMELINE = [
  {
    title: 'WordPress Developer — Wedesigntech',
    meta: 'Coimbatore, TN · Present',
    points: [
      'Build and customize WordPress sites end-to-end with advanced Elementor page builds',
      'Configure WooCommerce stores — catalogs, payments, shipping, checkout',
      'Integrate booking, SEO, and performance plugins; tune Core Web Vitals',
      'Ship fully responsive, mobile-first builds across breakpoints',
    ],
  },
  {
    title: 'B.E. Electronics & Instrumentation — Government College of Technology',
    meta: 'Coimbatore · 2021 – 2024 · CGPA 7.1',
    points: ['Built a foundation in systems thinking that carried straight into structuring frontend architecture'],
  },
  {
    title: 'Diploma, Electrical & Electronics — PSG Polytechnic College',
    meta: 'Coimbatore · 2018 – 2020 · CGPA 8.3',
    points: ['Started coding on the side — the seed of a WordPress-and-React career'],
  },
]

export default function Experience() {
  return (
    <section id="experience">
      <div className="section-head">
        <span className="section-num mono">03</span>
        <h2>Experience</h2>
        <div className="section-line"></div>
      </div>
      <div className="timeline">
        {TIMELINE.map((item) => (
          <div className="timeline-item" key={item.title}>
            <h3>{item.title}</h3>
            <div className="meta">{item.meta}</div>
            <ul>
              {item.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
