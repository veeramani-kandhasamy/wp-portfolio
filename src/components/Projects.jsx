const PROJECTS = [
  {
    n: 'WORK / 01',
    title: 'Software Solutions Site',
    desc: 'Agency website built with JavaScript and advanced WordPress plugins — responsive across every screen, styled for a modern, engaging feel.',
    tags: ['WordPress', 'JavaScript', 'PHP'],
    link: 'https://mrblack.wpenginepowered.com/',
  },
  {
    n: 'WORK / 02',
    title: 'Sports Telecast Page',
    desc: 'Live sports streaming page built on Sportspress and WooCommerce, with a bold interface designed to hold attention during broadcasts.',
    tags: ['Sportspress', 'WooCommerce'],
    link: 'https://bigil.wpengine.com/',
  },
  {
    n: 'WORK / 03',
    title: 'Yoga Class Booking',
    desc: 'Booking site for a yoga studio — WooCommerce plus a booking add-on for seamless class scheduling, payments, and registration.',
    tags: ['WooCommerce', 'Booking'],
    link: 'https://dhruva.wpengine.com/',
  },
  {
    n: 'WORK / 04',
    title: 'Task Management App',
    desc: 'A React.js task manager for creating, organizing, and tracking work — my first pure-React build outside CMS work, hooks and state from scratch.',
    tags: ['React.js', 'JavaScript'],
    link: 'https://veeramani-kandhasamy.github.io/Task-Management-App/',
  },
]

export default function Projects() {
  return (
    <section id="projects">
      <div className="section-head">
        <span className="section-num mono">04</span>
        <h2>Selected Work</h2>
        <div className="section-line"></div>
      </div>
      <div className="projects-grid">
        {PROJECTS.map((p) => (
          <div className="pcard" key={p.title}>
            <div className="pnum mono">{p.n}</div>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <div className="tags">
              {p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
            </div>
            {p.link && (
              <a className="plink" href={p.link} target="_blank" rel="noopener noreferrer">
                View Live →
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
