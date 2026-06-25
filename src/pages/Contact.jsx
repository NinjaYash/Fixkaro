import { useState } from 'react'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  const contactInfo = [
    {
      icon: '📧',
      title: 'Email Us',
      text: 'support@fixkaroo.com',
      sub: 'We reply within 24 hours',
    },
    {
      icon: '📞',
      title: 'Call Us',
      text: '+91 1800-FIXKAROO',
      sub: 'Mon-Sat, 8am to 8pm',
    },
    {
      icon: '📍',
      title: 'Visit Us',
      text: 'Koramangala, Bangalore',
      sub: 'Karnataka, India - 560034',
    },
    {
      icon: '💬',
      title: 'Live Chat',
      text: 'Available on the app',
      sub: '24/7 instant support',
    },
  ]

  return (
    <>
      <section className="page-hero" id="contact-hero">
        <div className="container">
          <h1>Contact Us</h1>
          <p>Have a question or need help? We're here for you — reach out anytime.</p>
        </div>
      </section>

      <section className="section" id="contact-form-section">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-form">
              <h2 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 800, marginBottom: 'var(--space-2)' }}>
                Send us a Message
              </h2>
              <p style={{ color: 'var(--gray-500)', marginBottom: 'var(--space-6)', fontSize: 'var(--font-size-sm)' }}>
                Fill out the form and our team will get back to you within 24 hours.
              </p>

              {submitted ? (
                <div style={{
                  textAlign: 'center',
                  padding: 'var(--space-12)',
                  color: 'var(--green-600)',
                }}>
                  <div style={{ fontSize: '3rem', marginBottom: 'var(--space-4)' }}>✅</div>
                  <h3 style={{ marginBottom: 'var(--space-2)' }}>Message Sent!</h3>
                  <p style={{ color: 'var(--gray-500)' }}>We'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
                    <div className="form-group">
                      <label htmlFor="contact-name">Full Name</label>
                      <input
                        type="text"
                        id="contact-name"
                        name="name"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="contact-email">Email</label>
                      <input
                        type="email"
                        id="contact-email"
                        name="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-subject">Subject</label>
                    <select
                      id="contact-subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select a topic</option>
                      <option value="booking">Booking Issue</option>
                      <option value="payment">Payment Issue</option>
                      <option value="provider">Become a Provider</option>
                      <option value="feedback">General Feedback</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-message">Message</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      placeholder="Tell us how we can help you..."
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      required
                    />
                  </div>

                  <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }} id="contact-submit">
                    Send Message →
                  </button>
                </form>
              )}
            </div>

            <div className="contact-info-cards">
              {contactInfo.map((info) => (
                <div className="contact-info-card" key={info.title}>
                  <div className="contact-icon">{info.icon}</div>
                  <div>
                    <h4>{info.title}</h4>
                    <p style={{ fontWeight: 600, color: 'var(--gray-800)', marginBottom: '2px' }}>{info.text}</p>
                    <p>{info.sub}</p>
                  </div>
                </div>
              ))}

              {/* Map placeholder */}
              <div style={{
                borderRadius: 'var(--radius-xl)',
                overflow: 'hidden',
                height: '200px',
                background: 'var(--green-50)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px dashed var(--green-200)',
                flexDirection: 'column',
                gap: 'var(--space-2)',
              }}>
                <span style={{ fontSize: '2rem' }}>🗺️</span>
                <span style={{ color: 'var(--green-600)', fontWeight: 600, fontSize: 'var(--font-size-sm)' }}>
                  Koramangala, Bangalore
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact
