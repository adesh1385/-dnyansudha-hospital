import { useMemo, useState } from 'react'

const serviceOptions = [
  'Emergency & Critical Care',
  'Diabetes Management',
  'Hypertension Care',
  'Stroke / Paralysis Diagnosis',
  'Joint & Bone Care',
  'General Surgery',
  'Tumor-related Surgery',
  "Women's Health",
  'Family Medicine',
  'General Health',
]

const initialFormData = {
  patientName: '',
  mobileNumber: '',
  service: '',
  preferredDate: '',
  preferredTime: '',
  message: '',
}

function Appointment() {
  const [formData, setFormData] = useState(initialFormData)
  const [errors, setErrors] = useState({})
  const [successMessage, setSuccessMessage] = useState('')

  const minDate = useMemo(() => {
    const today = new Date()
    const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    return localDate.toISOString().split('T')[0]
  }, [])

  const updateField = (event) => {
    const { name, value } = event.target

    setFormData((current) => ({
      ...current,
      [name]: value,
    }))

    setErrors((current) => ({
      ...current,
      [name]: undefined,
    }))
  }

  const validateForm = () => {
    const nextErrors = {}
    const trimmedName = formData.patientName.trim()
    const digitsOnly = formData.mobileNumber.replace(/\D/g, '')

    if (!trimmedName) {
      nextErrors.patientName = 'Patient name is required.'
    } else if (trimmedName.length < 2) {
      nextErrors.patientName = 'Please enter a valid patient name.'
    }

    if (!formData.mobileNumber.trim()) {
      nextErrors.mobileNumber = 'Mobile number is required.'
    } else if (digitsOnly.length !== 10) {
      nextErrors.mobileNumber = 'Please enter a valid 10-digit mobile number.'
    }

    if (!formData.service) {
      nextErrors.service = 'Please choose a service.'
    }

    if (!formData.preferredDate) {
      nextErrors.preferredDate = 'Preferred date is required.'
    } else if (formData.preferredDate < minDate) {
      nextErrors.preferredDate = 'Please select today or a future date.'
    }

    if (!formData.preferredTime) {
      nextErrors.preferredTime = 'Preferred time is required.'
    }

    if (!formData.message.trim()) {
      nextErrors.message = 'Please share the reason for your visit.'
    } else if (formData.message.trim().length < 8) {
      nextErrors.message = 'Please add a little more detail for the visit reason.'
    }

    return nextErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = validateForm()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setSuccessMessage('')
      return
    }

    const patientName = formData.patientName.trim()
    const service = formData.service
    const requestedDate = new Date(`${formData.preferredDate}T00:00:00`)
    const formattedDate = requestedDate.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })

    setSuccessMessage(
      `Thank you, ${patientName}. Your appointment request for ${service} on ${formattedDate} at ${formData.preferredTime} has been noted. Please contact the hospital by phone for confirmation.`,
    )
    setErrors({})
    setFormData(initialFormData)
  }

  return (
    <section className="appointment-section section section-surface" id="appointment">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Appointment</span>
          <h2>Request an appointment with our care team</h2>
        </div>

        <div className="appointment-grid">
          <div className="appointment-card card reveal-card">
            <div className="card-body">
              <h3>Book a visit</h3>
              <p>
                Share your details and preferred schedule. This form is for a frontend
                appointment request only and will not store data in a hospital database.
              </p>

              <form className="appointment-form" onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <label className="field" htmlFor="patientName">
                    <span>Patient Name</span>
                    <input
                      id="patientName"
                      name="patientName"
                      type="text"
                      value={formData.patientName}
                      onChange={updateField}
                      autoComplete="name"
                      aria-invalid={Boolean(errors.patientName)}
                      aria-describedby={errors.patientName ? 'patientName-error' : undefined}
                      placeholder="Enter patient name"
                      required
                    />
                    {errors.patientName && (
                      <small id="patientName-error" className="error-text">
                        {errors.patientName}
                      </small>
                    )}
                  </label>
                </div>

                <div className="form-row two-columns">
                  <label className="field" htmlFor="mobileNumber">
                    <span>Mobile Number</span>
                    <input
                      id="mobileNumber"
                      name="mobileNumber"
                      type="tel"
                      inputMode="numeric"
                      value={formData.mobileNumber}
                      onChange={updateField}
                      autoComplete="tel"
                      aria-invalid={Boolean(errors.mobileNumber)}
                      aria-describedby={errors.mobileNumber ? 'mobileNumber-error' : undefined}
                      placeholder="Enter 10-digit mobile number"
                      required
                    />
                    {errors.mobileNumber && (
                      <small id="mobileNumber-error" className="error-text">
                        {errors.mobileNumber}
                      </small>
                    )}
                  </label>

                  <label className="field" htmlFor="service">
                    <span>Select Service / Department</span>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={updateField}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'service-error' : undefined}
                      required
                    >
                      <option value="">Choose a service</option>
                      {serviceOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <small id="service-error" className="error-text">
                        {errors.service}
                      </small>
                    )}
                  </label>
                </div>

                <div className="form-row two-columns">
                  <label className="field" htmlFor="preferredDate">
                    <span>Preferred Date</span>
                    <input
                      id="preferredDate"
                      name="preferredDate"
                      type="date"
                      min={minDate}
                      value={formData.preferredDate}
                      onChange={updateField}
                      aria-invalid={Boolean(errors.preferredDate)}
                      aria-describedby={errors.preferredDate ? 'preferredDate-error' : undefined}
                      required
                    />
                    {errors.preferredDate && (
                      <small id="preferredDate-error" className="error-text">
                        {errors.preferredDate}
                      </small>
                    )}
                  </label>

                  <label className="field" htmlFor="preferredTime">
                    <span>Preferred Time</span>
                    <input
                      id="preferredTime"
                      name="preferredTime"
                      type="time"
                      value={formData.preferredTime}
                      onChange={updateField}
                      aria-invalid={Boolean(errors.preferredTime)}
                      aria-describedby={errors.preferredTime ? 'preferredTime-error' : undefined}
                      required
                    />
                    {errors.preferredTime && (
                      <small id="preferredTime-error" className="error-text">
                        {errors.preferredTime}
                      </small>
                    )}
                  </label>
                </div>

                <label className="field" htmlFor="message">
                  <span>Message / Reason for Visit</span>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={updateField}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    placeholder="Describe the purpose of your visit"
                    required
                  />
                  {errors.message && (
                    <small id="message-error" className="error-text">
                      {errors.message}
                    </small>
                  )}
                </label>

                <button type="submit" className="btn btn-primary btn-block submit-button">
                  Submit Appointment Request
                </button>
              </form>

              {successMessage && (
                <div className="success-banner" role="status" aria-live="polite">
                  <strong>Appointment request received.</strong>
                  <p>{successMessage}</p>
                  <a href="tel:7385410511" className="btn btn-secondary btn-small">
                    Contact the hospital by phone
                  </a>
                </div>
              )}
            </div>
          </div>

          <aside className="appointment-aside card reveal-card" aria-label="Appointment support details">
            <div className="card-body">
              <span className="section-label small-label">Need urgent help?</span>
              <h3>Speak directly with the hospital</h3>

              <div className="phone-stack">
                <a href="tel:7385410511" className="phone-item">
                  <span className="phone-code">Call</span>
                  <strong>7385410511</strong>
                </a>
                <a href="tel:9028843140" className="phone-item">
                  <span className="phone-code">Call</span>
                  <strong>9028843140</strong>
                </a>
                <a href="tel:0244295544" className="phone-item">
                  <span className="phone-code">Call</span>
                  <strong>0244295544</strong>
                </a>
              </div>

              <div className="appointment-note">
                <h4>Verified hospital details</h4>
                <p>
                  DNYANSUDHA MULTISPECIALITY HOSPITAL<br />
                  Behind New Bus Stand, Beed-Pathardi Road,<br />
                  Shirur Kasar, Taluka: Shirur Kasar,<br />
                  District: Beed, Maharashtra, India.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

export default Appointment
