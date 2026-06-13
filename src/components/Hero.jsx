import { useEffect, useState } from 'react'
import heroBg from '../assets/hero_bg.png'

function Hero() {
  const [stats, setStats] = useState({ members: 0, trainers: 0, stories: 0 })

  useEffect(() => {
    // Count up animation logic
    const duration = 2000 // 2 seconds
    const steps = 50
    const stepTime = duration / steps
    
    let step = 0
    const targetMembers = 15 // representing 15k+
    const targetTrainers = 52
    const targetStories = 98

    const timer = setInterval(() => {
      step++
      setStats({
        members: Math.min(Math.floor((targetMembers / steps) * step), targetMembers),
        trainers: Math.min(Math.floor((targetTrainers / steps) * step), targetTrainers),
        stories: Math.min(Math.floor((targetStories / steps) * step), targetStories)
      })

      if (step >= steps) {
        clearInterval(timer)
      }
    }, stepTime)

    return () => clearInterval(timer)
  }, [])

  const handleCtaClick = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="hero-sec" style={{ backgroundImage: `url(${heroBg})` }}>
      <div className="container">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot" style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent)', marginRight: '8px' }}></span>
            New Year, New Goals - 30% Off Plans
          </div>
          <h1 className="hero-title">
            Transform Your <span>Body</span><br />
            Transform Your <span>Life</span>
          </h1>
          <p className="hero-desc">
            Push your limits, achieve your dream physique, and build a healthier lifestyle with our state-of-the-art facilities and elite training guidance.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={() => handleCtaClick('pricing')}>
              Join Now
            </button>
            <button className="btn btn-secondary" onClick={() => handleCtaClick('programs')}>
              View Plans
            </button>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <h3>{stats.members}k<span>+</span></h3>
              <p>Active Members</p>
            </div>
            <div className="stat-item">
              <h3>{stats.trainers}<span>+</span></h3>
              <p>Expert Coaches</p>
            </div>
            <div className="stat-item">
              <h3>{stats.stories}<span>%</span></h3>
              <p>Success Stories</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Dynamic backdrop ambient glow */}
      <div className="glow-blur" style={{ top: '10%', right: '10%', width: '400px', height: '400px', background: 'rgba(255, 69, 0, 0.15)' }}></div>
    </section>
  )
}

export default Hero
