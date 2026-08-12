const phoneNumbers = [
  { label: 'Primary', value: '7385410511', href: 'tel:7385410511' },
  { label: 'Secondary', value: '9028843140', href: 'tel:9028843140' },
  { label: 'Hospital', value: '0244295544', href: 'tel:0244295544' },
]

const mapsQuery = encodeURIComponent(
  'DNYANSUDHA MULTISPECIALITY HOSPITAL, Behind New Bus Stand, Beed-Pathardi Road, Shirur Kasar, Maharashtra, India',
)

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`

function Contact() {
  return (
    <section className="contact-section section section-accent" id="contact">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Contact</span>
          <h2>We’re here to help with your care journey</h2>
        </div>

        <div className="contact-layout">
          <div className="contact-card card reveal-card">
            <div className="card-body">
              <div className="contact-brand-block">
                <span className="section-label small-label">Hospital</span>
                <h3>DNYANSUDHA MULTISPECIALITY HOSPITAL</h3>
              </div>

              <address className="contact-address">
                Behind New Bus Stand, Beed-Pathardi Road,<br />
                Shirur Kasar, Taluka: Shirur Kasar,<br />
                District: Beed, Maharashtra, India.
              </address>

              <div className="contact-phone-list" aria-label="Hospital phone numbers">
                {phoneNumbers.map((phone) => (
                  <a key={phone.value} href={phone.href} className="contact-phone-item" aria-label={`Call ${phone.value}`}>
                    <span>{phone.label}</span>
                    <strong>{phone.value}</strong>
                  </a>
                ))}
              </div>

              <div className="cta-group">
                <a href="tel:7385410511" className="btn btn-primary">
                  Call Now
                </a>
                <a href={mapsUrl} target="_blank" rel="noreferrer" className="btn btn-secondary">
                  Get Directions
                </a>
                <a href="#appointment" className="btn btn-primary btn-soft">
                  Book Appointment
                </a>
              </div>
            </div>
          </div>

          <div className="map-card card reveal-card">
            <div className="card-body">
              <div className="map-header">
                <h3>Find us</h3>
                <a href={mapsUrl} target="_blank" rel="noreferrer" className="inline-link">
                  Open in Google Maps
                </a>
              </div>

              <div className="map-preview" aria-label="Google Maps location preview">
                <div className="map-pin" aria-hidden="true">📍</div>
                <div className="map-meta">
                  <strong>DNYANSUDHA MULTISPECIALITY HOSPITAL</strong>
                  <span>Shirur Kasar, Beed, Maharashtra, India</span>
                </div>
              </div>

              <a href={mapsUrl} target="_blank" rel="noreferrer" className="btn btn-primary btn-block map-button">
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
