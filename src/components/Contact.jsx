export default function Contact() {
  return (
    <div className="contact-wrap" id="contact">
      <div className="contact-inner">
        <div className="eyebrow" style={{ marginBottom: 20 }}>
          <span className="dot"></span> Currently Available
        </div>
        <h2>Let's build<br />something <span style={{ color: 'var(--red)' }}>solid</span>.</h2>
        <p>Remote or onsite — Namakkal, Tamil Nadu &amp; beyond.</p>
        <div className="contact-btns">
          <a className="btn btn-primary" href="mailto:mrveerakandhasamy@gmail.com">Email Me</a>
          <a className="btn btn-outline" href="https://github.com/veeramani-kandhasamy" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="btn btn-outline" href="https://www.linkedin.com/in/veeramani-kandhasamy" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className="btn btn-outline" href={`${import.meta.env.BASE_URL}resume.pdf`} download>Download Resume</a>
        </div>
      </div>
    </div>
  )
}
