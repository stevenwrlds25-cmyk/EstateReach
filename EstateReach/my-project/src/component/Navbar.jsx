
function Navbar() {
  const [menuOpen, setMenuOpen] = React.useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <a href="#home" className="brand" onClick={closeMenu}>
        <span className="brand-mark">E</span>
        <span>ESTATEREACH</span>
      </a>

      <div className={`nav-links ${menuOpen ? "nav-links-open" : ""}`}>
        <a href="#home" onClick={closeMenu}>Home</a>
        <a href="#services" onClick={closeMenu}>Services</a>
        <a href="#work" onClick={closeMenu}>Our Work</a>
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>
      </div>

      <a
        href="#client-login"
        className="nav-button"
        onClick={closeMenu}
      >
        <span>♙</span>
        Client Login
        <span>↗</span>
      </a>

      <button
        className="mobile-menu"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? "✕" : "☰"}
      </button>
    </nav>
  );
}
