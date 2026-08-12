const floatingActions = [
  {
    key: 'call',
    label: 'Call Now',
    href: 'tel:7385410511',
    icon: '☎',
    className: 'float-call',
  },
  {
    key: 'whatsapp',
    label: 'WhatsApp',
    href: 'https://wa.me/917385410511',
    icon: '✆',
    className: 'float-whatsapp',
    external: true,
  },
  {
    key: 'emergency',
    label: 'Emergency',
    href: 'tel:7385410511',
    icon: '⚕',
    className: 'float-emergency',
  },
]

function FloatingActions() {
  return (
    <div className="floating-actions" aria-label="Quick hospital actions">
      {floatingActions.map((action) => (
        <a
          key={action.key}
          href={action.href}
          className={`floating-action ${action.className}`}
          aria-label={action.label}
          title={action.label}
          target={action.external ? '_blank' : undefined}
          rel={action.external ? 'noreferrer' : undefined}
        >
          <span aria-hidden="true">{action.icon}</span>
        </a>
      ))}
    </div>
  )
}

export default FloatingActions
