export default function Header({ theme, onToggleTheme }) {
  return (
    <header>
      <div className="logo">
        <div className="eq"><span></span><span></span><span></span><span></span><span></span></div>
        VEERAMANI&nbsp;K
      </div>
      <nav className="links">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>
      <div className="nav-right">
        <div
          className="theme-toggle"
          onClick={onToggleTheme}
          role="button"
          aria-label="Toggle light and dark theme"
          title="Toggle theme"
        ></div>
      </div>
    </header>
  )
}
