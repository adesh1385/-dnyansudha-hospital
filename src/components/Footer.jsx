const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Doctor', href: '#doctor' },
  { label: 'Services', href: '#services' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Appointment', href: '#appointment' },
  { label: 'Contact', href: '#contact' },
]

const phoneNumbers = [
  { href: 'tel:7385410511', value: '7385410511' },
  { href: 'tel:9028843140', value: '9028843140' },
  { href: 'tel:0244295544', value: '0244295544' },
]

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="brand footer-brand-mark">
            <span className="brand-mark" aria-hidden="true">
              D
            </span>
            <span className="brand-text">
              <strong>DNYANSUDHA</strong>
              <span>MULTISPECIALITY HOSPITAL</span>
            </span>
          </div>

          <p className="footer-tagline">Designed with care for better healthcare access</p>
        </div>

        <div className="footer-column">
          <h3>Quick navigation</h3>
          <ul className="footer-links">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-column">
          <h3>Contact</h3>
          <address className="footer-address">
            Behind New Bus Stand, Beed-Pathardi Road,
            <br />
            Shirur Kasar, Taluka: Shirur Kasar,
            <br />
            District: Beed, Maharashtra, India.
          </address>

          <ul className="footer-phones">
            {phoneNumbers.map((phone) => (
              <li key={phone.value}>
                <a href={phone.href}>{phone.value}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-column footer-cta-column">
          <h3>Need care support?</h3>
          <a href="#appointment" className="btn btn-primary">
            Book Appointment
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-content">
          <p>© 2026 DNYANSUDHA MULTISPECIALITY HOSPITAL. All Rights Reserved. | Developed by Adesh Ramesh Bade (AB Web Developer)</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
