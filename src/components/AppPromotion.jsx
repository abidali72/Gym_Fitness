import appMockup from '../assets/app_mockup.png'

function AppPromotion() {
  const features = [
    { title: 'Interactive Workout Logging', desc: 'Log sets, reps, and rest timers on the go.' },
    { title: 'Heart Rate & Intensity Tracking', desc: 'Sync with smartwatches to monitor exertion.' },
    { title: 'Custom Meal & Nutrition Log', desc: 'Track daily macro intake and hydration goals.' },
    { title: 'Progressive Lift Analytics', desc: 'View graphical strength trends over time.' }
  ]

  return (
    <section id="app-promo">
      <div className="container">
        <div className="promo-wrapper">
          <div className="promo-content">
            <span className="section-subtitle">Stay Connected</span>
            <h2 className="promo-title">Download Our <span>Companion App</span></h2>
            <p className="promo-desc" style={{ color: 'var(--secondary)', marginBottom: '24px' }}>
              Take your workouts, nutrition tables, and coach feedbacks anywhere. Our iOS and Android application syncs directly with our facility databases.
            </p>

            <ul className="promo-features">
              {features.map((feat, idx) => (
                <li key={idx}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: '22px', height: '22px', fill: 'var(--accent)', flexShrink: 0 }}>
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                  <div>
                    <strong style={{ color: 'var(--primary)', display: 'block', fontSize: '15px' }}>{feat.title}</strong>
                    <span style={{ fontSize: '13px', color: 'var(--secondary)' }}>{feat.desc}</span>
                  </div>
                </li>
              ))}
            </ul>

            <div className="download-buttons">
              <a href="#" className="download-btn" onClick={(e) => e.preventDefault()}>
                <svg viewBox="0 0 24 24">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.82M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.2.67-2.92 1.49-.62.71-1.16 1.85-1.01 2.96 1.09.09 2.21-.55 2.94-1.39z"/>
                </svg>
                <div className="download-text">
                  <span className="download-sub">Download on the</span>
                  <span className="download-main">App Store</span>
                </div>
              </a>

              <a href="#" className="download-btn" onClick={(e) => e.preventDefault()}>
                <svg viewBox="0 0 24 24">
                  <path d="M5 3.22a1.86 1.86 0 00-.47 1.28v15a1.86 1.86 0 00.47 1.28l8.32-8.32zm9.73 6.88L20 12l-5.27-1.9zm-4.73 4.73l5.27 1.9-2.07-2.07zm1-4l4.27 1.55 3.32-3.32a1.8 1.8 0 00-1-1.55zm-1 3.12l8.32 8.32a1.8 1.8 0 001-.58 1.8 1.8 0 00-.14-1l-3.91-3.91z"/>
                </svg>
                <div className="download-text">
                  <span className="download-sub">GET IT ON</span>
                  <span className="download-main">Google Play</span>
                </div>
              </a>
            </div>
          </div>

          <div className="app-mockup-wrapper">
            <img src={appMockup} alt="IronPulse Fitness App" className="app-mockup-img" />
            <div className="glow-blur" style={{ top: '30%', right: '30%', width: '300px', height: '300px', background: 'rgba(255, 69, 0, 0.15)' }}></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AppPromotion
