import { useState, useEffect } from 'react'

function Navbar() {
  const [sticky, setSticky] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 50)

      // Active section tracking on scroll
      const sections = ['home', 'why-us', 'programs', 'trainers', 'pricing', 'testimonials', 'contact']
      const scrollPosition = window.scrollY + 200

      for (const section of sections) {
        const el = document.getElementById(section)
        if (el) {
          const top = el.offsetTop
          const height = el.offsetHeight
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLinkClick = (id) => {
    setMenuOpen(false)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav className={`navbar ${sticky ? 'sticky' : ''}`}>
      <div className="container navbar-container">
        <a href="#home" className="logo" onClick={(e) => { e.preventDefault(); handleLinkClick('home'); }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="var(--accent)" style={{ marginRight: '4px' }}>
            <path d="M20.57 14.86L22 13.43l-1.43-1.43-1.43 1.43 1.43 1.43zM3.43 9.14L2 10.57l1.43 1.43 1.43-1.43L3.43 9.14zM23 10h-2V7h2V5h-2V2h-2v3h-3V2h-2v3h-2V2H8v3H6V2H4v3H2v2h2v3H2v2h2v3H2v2h2v3h2v-3h2v3h2v-3h2v3h2v-3h2v3h2v-3h2v3h2v-2h-2v-3h2v-2h-2v-3h2v-2zM6 17v-4h2v4H6zm4 0v-4h4v4h-4zm6 0h-2v-4h2v4zm2-6h-2V7h2v4zm-4 0h-4V7h4v4zM8 11H6V7h2v4z"/>
          </svg>
          IRON<span>PULSE</span>
        </a>

        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <li>
            <span 
              className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}
              onClick={() => handleLinkClick('home')}
            >
              Home
            </span>
          </li>
          <li>
            <span 
              className={`nav-link ${activeSection === 'programs' ? 'active' : ''}`}
              onClick={() => handleLinkClick('programs')}
            >
              Programs
            </span>
          </li>
          <li>
            <span 
              className={`nav-link ${activeSection === 'trainers' ? 'active' : ''}`}
              onClick={() => handleLinkClick('trainers')}
            >
              Trainers
            </span>
          </li>
          <li>
            <span 
              className={`nav-link ${activeSection === 'pricing' ? 'active' : ''}`}
              onClick={() => handleLinkClick('pricing')}
            >
              Pricing
            </span>
          </li>
          <li>
            <span 
              className={`nav-link ${activeSection === 'testimonials' ? 'active' : ''}`}
              onClick={() => handleLinkClick('testimonials')}
            >
              Testimonials
            </span>
          </li>
          <li>
            <span 
              className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}
              onClick={() => handleLinkClick('contact')}
            >
              Contact
            </span>
          </li>
        </ul>

        <div className="nav-cta">
          <button className="btn btn-primary" onClick={() => handleLinkClick('pricing')} style={{ padding: '8px 20px', fontSize: '14px' }}>
            Join Now
          </button>
        </div>

        <button 
          className="menu-btn" 
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          )}
        </button>
      </div>
    </nav>
  )
}

export default Navbar
