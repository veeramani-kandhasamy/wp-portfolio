export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <div className="eyebrow"><span className="dot"></span> Open to Remote &amp; Onsite Roles</div>
        <h1>Building<br />interfaces<br />that <span className="accent">ship</span>.</h1>
        <p className="role">
          WordPress &amp; React developer from Tamil Nadu, India. I build fast, responsive
          sites and product UIs — from Elementor builds to custom React front ends —
          tuned like a good mix: every layer in its place.
        </p>
        <div className="btn-row">
          <a className="btn btn-primary" href={`${import.meta.env.BASE_URL}resume.pdf`} download>
            &#8595; Download Resume
          </a>
          <a className="btn btn-outline" href="#projects">View Work</a>
        </div>
        <div className="status-row">
          <div className="status mono">EMAIL — mrveerakandhasamy@gmail.com</div>
          <div className="status mono">GITHUB — veeramani-kandhasamy</div>
        </div>
      </div>
      <div className="hero-portrait">
        <div className="portrait-frame">
          <img src={`${import.meta.env.BASE_URL}images/veeramani.jpg`} alt="Veeramani K" />
          <div className="portrait-tag mono">NAMAKKAL, IN</div>
        </div>
      </div>
    </section>
  )
}
