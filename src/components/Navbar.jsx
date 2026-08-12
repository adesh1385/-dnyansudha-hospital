import { useState } from 'react'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Doctor', href: '#doctor' },
  { label: 'Services', href: '#services' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen((current) => !current)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main navigation">
        <a className="brand" href="#home" aria-label="DNYANSUDHA MULTISPECIALITY HOSPITAL home">
          <span className="brand-mark" aria-hidden="true">
            D
          </span>
          <span className="brand-text">
            <strong>DNYANSUDHA</strong>
            <span>MULTISPECIALITY HOSPITAL</span>
          </span>
        </a>

        <button
          type="button"
          className={`nav-toggle ${isMenuOpen ? 'is-open' : ''}`}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={toggleMenu}
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`nav-panel ${isMenuOpen ? 'is-open' : ''}`} id="primary-navigation">
          <ul className="nav-links">
            {navItems.map((item) => (
              <li key={item.label}>
                <a className="nav-link" href={item.href} onClick={closeMenu}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a className="btn btn-primary nav-cta" href="#contact" onClick={closeMenu}>
            Book Appointment
          </a>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
