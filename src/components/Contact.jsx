import { useState } from 'react'

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    
    setLoading(true)
    // Simulate API request
    setTimeout(() => {
      setSubmitted(true)
      setLoading(false)
      setForm({ name: '', email: '', subject: '', message: '' })
      
      // Auto fade out success message
      setTimeout(() => setSubmitted(false), 5000)
    }, 1500)
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  return (
    <section id="contact">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Reach Out</span>
          <h2 className="section-title">Get In <span>Touch</span></h2>
          <p className="section-desc">
            Have questions about schedules, coaching slots, or custom pricing? Fill out the form or drop by.
          </p>
        </div>

        <div className="contact-wrapper">
          {/* Info Details Panel */}
          <div className="contact-info-panel">
            <div className="contact-detail-item">
              <div className="contact-icon-box">
                <svg viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
              </div>
              <div className="contact-info-text">
                <h4>Our Location</h4>
                <p>742 Evergreens Blvd, Suite 100, Seattle, WA 98101</p>
              </div>
            </div>

            <div className="contact-detail-item">
              <div className="contact-icon-box">
                <svg viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
              </div>
              <div className="contact-info-text">
                <h4>Email Support</h4>
                <p>contact@ironpulsefitness.com</p>
              </div>
            </div>

            <div className="contact-detail-item">
              <div className="contact-icon-box">
                <svg viewBox="0 0 24 24">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                </svg>
              </div>
              <div className="contact-info-text">
                <h4>Call Desk</h4>
                <p>+1 (555) 739-1082</p>
              </div>
            </div>

            {/* Embedded Map */}
            <div className="map-placeholder">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m4!2s0x5490102c93d83355%3A0x10a5198030c25a0a!2sSeattle%2C+WA!5m2!1s1en!2s2us" 
                width="100%" 
                height="100%" 
                allowFullScreen="" 
                loading="lazy"
                title="IronPulse Gym Map Location"
              ></iframe>
            </div>
          </div>

          {/* Contact Form Panel */}
          <form className="contact-form glass" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="form-name">Full Name</label>
              <input 
                type="text" 
                id="form-name"
                name="name" 
                value={form.name} 
                onChange={handleChange} 
                className="form-input" 
                placeholder="John Doe"
                required 
              />
            </div>

            <div className="form-group">
              <label htmlFor="form-email">Email Address</label>
              <input 
                type="email" 
                id="form-email"
                name="email" 
                value={form.email} 
                onChange={handleChange} 
                className="form-input" 
                placeholder="johndoe@email.com"
                required 
              />
            </div>

            <div className="form-group">
              <label htmlFor="form-subject">Subject</label>
              <input 
                type="text" 
                id="form-subject"
                name="subject" 
                value={form.subject} 
                onChange={handleChange} 
                className="form-input" 
                placeholder="Membership Inquiry" 
              />
            </div>

            <div className="form-group">
              <label htmlFor="form-msg">Your Message</label>
              <textarea 
                id="form-msg"
                name="message" 
                value={form.message} 
                onChange={handleChange} 
                className="form-input" 
                placeholder="Tell us about your fitness goals..."
                required
              ></textarea>
            </div>

            {submitted && (
              <div className="form-success-msg">
                Your message was sent successfully! We will contact you within 24 hours.
              </div>
            )}

            <button 
              type="submit" 
              className="btn btn-primary" 
              disabled={loading}
              style={{ alignSelf: 'flex-start' }}
            >
              {loading ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
