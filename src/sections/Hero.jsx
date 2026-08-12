import hospitalImage from '../assets/images/hospital.jpg'

function Hero() {
  return (
    <section className="hero-section section section-accent" id="home">
      <div className="container hero-grid">
        <div className="hero-content">
          <span className="hero-badge">Compassionate care</span>
          <h1 className="hero-title">Healthcare that feels personal and reassuring.</h1>
          <p className="hero-copy">
            Welcome to DNYANSUDHA MULTISPECIALITY HOSPITAL — a patient-first healthcare
            environment focused on thoughtful medical support, comfort, and continuity of care.
          </p>

          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">
              Book an Appointment
            </a>
            <a href="#contact" className="btn btn-secondary">
              Contact Us
            </a>
          </div>

          <div className="hero-meta" aria-label="Care highlights">
            <span className="meta-pill">Multispeciality care</span>
            <span className="meta-pill">Patient-focused approach</span>
          </div>
        </div>

        <div className="hero-visual" aria-label="Hospital building and care environment">
          <div className="hero-image-frame">
            <img
              src={hospitalImage}
              alt="DNYANSUDHA MULTISPECIALITY HOSPITAL exterior"
            />
          </div>

          <div className="floating-card" aria-label="Healthcare support highlight">
            <span className="floating-label">Healthcare support</span>
            <strong>Compassionate care</strong>
            <span>Patient-first support</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
