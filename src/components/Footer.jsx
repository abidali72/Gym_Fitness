import { useState } from 'react'

function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false)

  const handleNewsletterSubmit = (e) => {
    e.preventDefault()
    if (!newsletterEmail) return
    setNewsletterSubscribed(true)
    setNewsletterEmail('')
    setTimeout(() => setNewsletterSubscribed(false), 5000)
  }

  const handleLinkClick = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Info */}
          <div className="footer-col">
            <a href="#home" className="logo" onClick={(e) => { e.preventDefault(); handleLinkClick('home'); }} style={{ marginBottom: '20px' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="var(--accent)" style={{ marginRight: '4px' }}>
                <path d="M20.57 14.86L22 13.43l-1.43-1.43-1.43 1.43 1.43 1.43zM3.43 9.14L2 10.57l1.43 1.43 1.43-1.43L3.43 9.14zM23 10h-2V7h2V5h-2V2h-2v3h-3V2h-2v3h-2V2H8v3H6V2H4v3H2v2h2v3H2v2h2v3H2v2h2v3h2v-3h2v3h2v-3h2v3h2v-3h2v3h2v-3h2v3h2v-2h-2v-3h2v-2h-2v-3h2v-2zM6 17v-4h2v4H6zm4 0v-4h4v4h-4zm6 0h-2v-4h2v4zm2-6h-2V7h2v4zm-4 0h-4V7h4v4zM8 11H6V7h2v4z"/>
              </svg>
              IRON<span>PULSE</span>
            </a>
            <p style={{ marginTop: '16px', color: 'var(--secondary)' }}>
              IronPulse is a premium athletic fitness brand dedicated to personal development, physical conditioning, and elite biomechanics.
            </p>
            <div className="footer-social-links">
              <a href="#" aria-label="Facebook">
                <svg viewBox="0 0 24 24">
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
                </svg>
              </a>
              <a href="#" aria-label="Instagram">
                <svg viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </a>
              <a href="#" aria-label="Twitter">
                <svg viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h3>Quick Links</h3>
            <ul className="footer-links" style={{ marginTop: '20px' }}>
              <li><span style={{ cursor: 'pointer' }} onClick={() => handleLinkClick('home')}>Home</span></li>
              <li><span style={{ cursor: 'pointer' }} onClick={() => handleLinkClick('programs')}>Programs</span></li>
              <li><span style={{ cursor: 'pointer' }} onClick={() => handleLinkClick('trainers')}>Trainers</span></li>
              <li><span style={{ cursor: 'pointer' }} onClick={() => handleLinkClick('pricing')}>Pricing</span></li>
              <li><span style={{ cursor: 'pointer' }} onClick={() => handleLinkClick('testimonials')}>Testimonials</span></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="footer-col">
            <h3>Contact Desk</h3>
            <ul className="footer-links" style={{ marginTop: '20px' }}>
              <li style={{ color: 'var(--secondary)', fontSize: '14px' }}>
                742 Evergreens Blvd, Seattle, WA
              </li>
              <li style={{ color: 'var(--secondary)', fontSize: '14px' }}>
                +1 (555) 739-1082
              </li>
              <li style={{ color: 'var(--secondary)', fontSize: '14px' }}>
                support@ironpulse.com
              </li>
            </ul>
          </div>

          {/* Newsletter subscription */}
          <div className="footer-col">
            <h3>Newsletter</h3>
            <p style={{ marginTop: '20px', color: 'var(--secondary)', fontSize: '14px' }}>
              Subscribe to receive weekly training advice, nutritional strategies, and promotion updates.
            </p>
            <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
              <input 
                type="email" 
                className="newsletter-input" 
                placeholder="Enter email..." 
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                required
                aria-label="Newsletter email address"
              />
              <button type="submit" className="newsletter-btn">
                Join
              </button>
            </form>
            {newsletterSubscribed && (
              <p style={{ color: 'var(--accent)', fontSize: '12px', marginTop: '8px', fontWeight: 'bold' }}>
                Thank you for subscribing!
              </p>
            )}
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="footer-bottom">
          <p className="footer-copy">
            &copy; {new Date().getFullYear()} IronPulse Fitness Center. All rights reserved.
          </p>
          <div className="footer-legal-links">
            <a href="#" onClick={(e) => e.preventDefault()}>Privacy Policy</a>
            <a href="#" onClick={(e) => e.preventDefault()}>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
