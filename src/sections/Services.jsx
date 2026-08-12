import { Activity, HeartPulse, ShieldPlus, Stethoscope } from 'lucide-react'

const serviceGroups = [
  {
    icon: HeartPulse,
    title: 'Emergency & Critical Care',
    description: 'Immediate response for urgent medical situations and trauma support.',
    items: [
      '24-hour emergency trauma support',
      'Snakebite management',
      'Heart attack management',
      'Poisoning management',
    ],
  },
  {
    icon: Activity,
    title: 'Specialized Treatments',
    description: 'Focused care for chronic conditions and neurological or musculoskeletal concerns.',
    items: [
      'Diabetes management',
      'Hypertension care',
      'Paralysis / stroke diagnosis',
      'Joint and bone disease management',
    ],
  },
  {
    icon: Stethoscope,
    title: 'Surgical Care',
    description: 'Procedure support in a well-equipped operating environment for surgical care.',
    items: [
      'General surgeries',
      'Tumor-related surgeries',
      'Well-equipped operating theater',
    ],
  },
  {
    icon: ShieldPlus,
    title: 'Maternal & General Health',
    description: 'Supportive health services covering women’s care and common medical conditions.',
    items: [
      'Women’s health services',
      'Stomach ailments',
      'Jaundice treatment',
    ],
  },
]

function Services() {
  return (
    <section className="services-section section section-surface" id="services">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Services</span>
          <h2>Comprehensive care across critical and everyday health needs</h2>
        </div>

        <div className="services-grid" aria-label="Hospital services overview">
          {serviceGroups.map(({ icon: Icon, title, description, items }, index) => (
            <article
              className="service-card card reveal-card"
              key={title}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="card-body">
                <div className="service-icon-wrap" aria-hidden="true">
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

export default Services
