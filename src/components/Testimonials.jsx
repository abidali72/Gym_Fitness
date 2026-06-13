import { useState, useEffect, useRef } from 'react'

function Testimonials() {
  const testimonials = [
    {
      name: 'Jessica Reynolds',
      role: 'Member since 2024',
      initials: 'JR',
      quote: 'IronPulse completely transformed how I think about workouts. The coaches are attentive and custom-tailored every session to match my joint recovery timeline. I lost 28 pounds and feel stronger than ever!',
      rating: 5
    },
    {
      name: 'Liam Sterling',
      role: 'Member since 2023',
      initials: 'LS',
      quote: 'The equipment quality here is unparalleled. I never have to wait in line for squat racks, and the atmosphere keeps me highly motivated. Certified nutritionists helped me fix my energy crashes through clean eating.',
      rating: 5
    },
    {
      name: 'David Kincaid',
      role: 'Member since 2025',
      initials: 'DK',
      quote: 'Outstanding facility. Having personal coaching changed the game for my deadlift posture. In just 4 months, my chronic lower back stiffness disappeared, and my lift stats increased by 60 pounds.',
      rating: 5
    }
  ]

  const [current, setCurrent] = useState(0)
  const autoPlayRef = useRef(null)

  const nextSlide = () => {
    setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1))
  }

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))
  }

  // Auto-play setup
  useEffect(() => {
    autoPlayRef.current = nextSlide
  })

  useEffect(() => {
    const play = () => {
      autoPlayRef.current()
    }
    const interval = setInterval(play, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="testimonials" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Reviews & Stories</span>
          <h2 className="section-title">What Members <span>Say</span></h2>
          <p className="section-desc">
            Read authentic feedback from members who reached their target fitness levels at our gym.
          </p>
        </div>

        <div className="testimonials-slider glass">
          {/* Navigation Arrows */}
          <button className="slider-nav-btn prev" onClick={prevSlide} aria-label="Previous Slide">
            <svg viewBox="0 0 24 24">
              <path d="M15.41 16.59L10.83 12l4.58-4.59L14 6l-6 6 6 6 1.41-1.41z"/>
            </svg>
          </button>
          
          <button className="slider-nav-btn next" onClick={nextSlide} aria-label="Next Slide">
            <svg viewBox="0 0 24 24">
              <path d="M8.59 16.58L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.42z"/>
            </svg>
          </button>

          {/* Testimonial slides track */}
          <div 
            className="testimonials-track"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {testimonials.map((test, idx) => (
              <div key={idx} className="testimonial-slide">
                <div className="stars">
                  {[...Array(test.rating)].map((_, i) => (
                    <svg key={i} viewBox="0 0 24 24">
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                    </svg>
                  ))}
                </div>
                <p className="testimonial-quote">
                  {test.quote}
                </p>
                <div className="client-info">
                  <div className="client-img-placeholder">
                    {test.initials}
                  </div>
                  <div className="client-details">
                    <h4 className="client-name">{test.name}</h4>
                    <p className="client-role">{test.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Dots */}
          <div className="slider-dots">
            {testimonials.map((_, idx) => (
              <button 
                key={idx} 
                className={`slider-dot ${idx === current ? 'active' : ''}`}
                onClick={() => setCurrent(idx)}
                aria-label={`Go to slide ${idx + 1}`}
              ></button>
            ))}
          </div>
        </div>
      </div>
      
      {/* Decorative Glow */}
      <div className="glow-blur" style={{ top: '10%', left: '10%', width: '300px', height: '300px', background: 'rgba(255, 69, 0, 0.06)' }}></div>
    </section>
  )
}

export default Testimonials
