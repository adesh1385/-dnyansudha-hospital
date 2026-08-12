const hospitalHighlights = [
  {
    title: 'Emergency & Critical Care',
    items: [
      '24-hour emergency trauma support',
      'Snakebite management',
      'Heart attack management',
      'Poisoning management',
    ],
  },
  {
    title: 'Specialized Treatments',
    items: [
      'Diabetes management',
      'Hypertension care',
      'Paralysis / stroke diagnosis',
      'Joint and bone disease management',
    ],
  },
  {
    title: 'Surgical Care',
    items: [
      'Well-equipped operating theater',
      'General surgeries',
      'Tumor-related surgeries',
    ],
  },
  {
    title: 'Maternal & General Health',
    items: [
      'Women’s health services',
      'Stomach ailments',
      'Jaundice treatment',
    ],
  },
]

const facilityItems = [
  {
    title: 'Diagnostics',
    list: [
      '24-hour City Scan Center',
      'Vedika City Scan Center',
      'Computerized digital X-ray services',
    ],
  },
  {
    title: 'Laboratory',
    list: ['In-house computerized pathology laboratory'],
  },
  {
    title: 'Critical Care',
    list: ['Air-conditioned ICU', 'Ventilator-equipped ICU'],
  },
  {
    title: 'Pharmacy',
    list: ['24-hour medical store', 'M/S Vedika Medical & General Stores'],
  },
  {
    title: 'Rooms',
    list: ['Deluxe rooms', 'AC rooms', 'Special private rooms'],
  },
  {
    title: 'Ambulance',
    list: ['24-hour oxygen-equipped ambulance service'],
  },
  {
    title: 'Insurance',
    list: ['Cashless health insurance facilities available'],
  },
]

import doctorImage from '../assets/images/doctor.jpg'

const doctors = [
  {
    name: 'Dr. Vivekanand Jha. Dhakne',
    image: doctorImage,
    role: 'Director • Consulting Physician • Diabetes Specialist',
    qualifications: [
      'D.N.B. (M.D. Medicine Chest)',
      'M.B.B.S.',
      'Dip. Diabetology',
      'C.C.M.T.D. (Thyroid)',
      'Fellow in Dialysis',
      '2D Echo Cardiography',
    ],
  },
  {
    name: 'Dr. Swapnali Vi. Dhakne',
    image: null,
    role: 'Gynecologist • Family Physician',
    qualifications: [
      'B.A.M.S.',
      'C.G.O.',
      'P.G.D.M.L.T.',
      'Registration No. I-96845-A',
    ],
  },
]

function About() {
  return (
    <>
      <section className="about-section section section-surface" id="about">
        <div className="container">
          <div className="section-header">
            <span className="section-label">About hospital</span>
            <h2>DNYANSUDHA MULTISPECIALITY HOSPITAL</h2>
          </div>

          <div className="about-layout">
            <div className="about-intro card">
              <div className="card-body">
                <p>
                  A multi-specialty healthcare facility offering comprehensive 24-hour
                  emergency services, diagnostics, and family medicine.
                </p>

                <div className="contact-panel" aria-label="Hospital contact details">
                  <h3>Contact & address</h3>
                  <address>
                    Behind New Bus Stand, Beed-Pathardi Road,<br />
                    Shirur Kasar, Taluka: Shirur Kasar,<br />
                    District: Beed, Maharashtra, India.
                  </address>

                  <ul className="contact-list">
                    <li>
                      <span>Phone</span>
                      <a href="tel:7385410511">7385410511</a>
                    </li>
                    <li>
                      <span>Phone</span>
                      <a href="tel:9028843140">9028843140</a>
                    </li>
                    <li>
                      <span>Phone</span>
                      <a href="tel:0244295544">0244295544</a>
                    </li>
                    <li>
                      <span>Email</span>
                      <span className="muted">No email is available</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="highlight-grid" aria-label="Hospital service highlights">
              {hospitalHighlights.map((item) => (
                <article className="info-card card" key={item.title}>
                  <div className="card-body">
                    <div className="card-icon" aria-hidden="true">+</div>
                    <h3>{item.title}</h3>
                    <ul>
                      {item.items.map((entry) => (
                        <li key={entry}>{entry}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="facility-section" id="facilities">
            <div className="section-header narrow-header">
              <span className="section-label">Facilities</span>
              <h3>Infrastructure designed for comfort, care, and response</h3>
            </div>

            <div className="facility-grid" aria-label="Hospital facilities">
              {facilityItems.map((facility) => (
                <article className="facility-card card" key={facility.title}>
                  <div className="card-body">
                    <h4>{facility.title}</h4>
                    <ul>
                      {facility.list.map((entry) => (
                        <li key={entry}>{entry}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="doctor-section section section-accent" id="doctor">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Our doctors</span>
            <h2>Experienced medical professionals guiding patient care</h2>
          </div>

          <div className="doctor-grid">
            {doctors.map((doctor) => (
              <article className="doctor-card card" key={doctor.name}>
                <div className="doctor-profile">
                  <div className="doctor-photo-frame">
                    {doctor.image ? (
                      <img
                        src={doctor.image}
                        alt={doctor.name}
                        className="doctor-photo"
                      />
                    ) : (
                      <div className="doctor-photo-placeholder" aria-label={`${doctor.name} profile placeholder`}>
                        {doctor.name
                          .split(' ')
                          .slice(0, 2)
                          .map((part) => part.charAt(0))
                          .join('')}
                      </div>
                    )}
                  </div>

                  <div className="doctor-content">
                    <p className="doctor-role">{doctor.role}</p>
                    <h3>{doctor.name}</h3>

                    <ul className="qualification-list">
                      {doctor.qualifications.map((qualification) => (
                        <li key={qualification}>{qualification}</li>
                      ))}
                    </ul>

                    <a className="btn btn-primary doctor-cta" href="#contact" aria-label={`Book appointment with ${doctor.name}`}>
                      Book Appointment
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default About
