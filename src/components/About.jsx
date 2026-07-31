export default function About() {
  return (
    <section id="about">
      <div className="section-head">
        <span className="section-num mono">01</span>
        <h2>About</h2>
        <div className="section-line"></div>
      </div>
      <div className="about-grid">
        <div>
          <p>
            I'm a <strong>WordPress developer</strong> with two-plus years building sites for
            agencies, e-commerce brands, and service businesses — everything from advanced
            Elementor builds to full <strong>WooCommerce</strong> stores with custom booking flows.
          </p>
          <p>
            Over the last year I've been pushing into <strong>React</strong>, building
            component-driven UIs beyond what a page builder can do alone. I care about the
            details that make a site feel fast and considered: load times, spacing, motion —
            the stuff a visitor feels before they can name it.
          </p>
          <p>
            Off-screen, I play <strong>piano and keyboard</strong> and produce music — probably
            why I think about interfaces the way I think about a mix: nothing loud that doesn't
            need to be.
          </p>
        </div>
        <div className="stat-grid">
          <div className="stat"><div className="num">2+</div><div className="lbl">Years Experience</div></div>
          <div className="stat"><div className="num">4</div><div className="lbl">Shipped Projects</div></div>
          <div className="stat"><div className="num">10+</div><div className="lbl">Plugins/Tools Mastered</div></div>
          <div className="stat"><div className="num">2</div><div className="lbl">Languages Fluent</div></div>
        </div>
      </div>
    </section>
  )
}
