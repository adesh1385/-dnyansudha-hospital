import {
  Activity,
  Ambulance,
  BedDouble,
  Building2,
  HeartPulse,
  ShieldCheck,
  Syringe,
} from 'lucide-react'

const facilityGroups = [
  {
    icon: Building2,
    title: 'Diagnostics',
    description: 'Modern diagnostic support for quick evaluation and timely treatment.',
    items: [
      '24-hour City Scan Center',
      'Vedika City Scan Center',
      'Computerized digital X-ray services',
    ],
  },
  {
    icon: Syringe,
    title: 'Laboratory',
    description: 'On-site testing for dependable diagnosis and treatment planning.',
    items: ['In-house computerized pathology laboratory'],
  },
  {
    icon: HeartPulse,
    title: 'Critical Care',
    description: 'Specialized monitoring in ventilator-supported and air-conditioned intensive care.',
    items: ['Air-conditioned ICU', 'Ventilator-equipped ICU'],
  },
  {
    icon: Activity,
    title: 'Pharmacy',
    description: 'Round-the-clock access to essential medicines and pharmacy support.',
    items: ['24-hour medical store', 'M/S Vedika Medical & General Stores'],
  },
  {
    icon: BedDouble,
    title: 'Rooms',
    description: 'Comfort-oriented rooms for recovery, privacy, and family care.',
    items: ['Deluxe rooms', 'AC rooms', 'Special private rooms'],
  },
  {
    icon: Ambulance,
    title: 'Ambulance',
    description: 'Emergency transportation for urgent response and patient transfer needs.',
    items: ['24-hour oxygen-equipped ambulance service'],
  },
  {
    icon: ShieldCheck,
    title: 'Insurance',
    description: 'Streamlined support for cashless health insurance assistance.',
    items: ['Cashless health insurance facilities available'],
  },
]

function Facilities() {
  return (
    <section className="facilities-section section section-accent" id="facilities">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Facilities</span>
          <h2>Care infrastructure built around patient comfort and response time</h2>
        </div>

        <div className="facilities-grid" aria-label="Hospital facilities overview">
          {facilityGroups.map(({ icon: Icon, title, description, items }, index) => (
            <article
              className="facility-card card reveal-card"
              key={title}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="card-body">
                <div className="service-icon-wrap facility-icon-wrap" aria-hidden="true">
                  <Icon size={22} />
                </div>

                <h3>{title}</h3>
                <p>{description}</p>

                <ul className="service-list">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Facilities
