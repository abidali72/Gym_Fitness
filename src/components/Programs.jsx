import heroBg from '../assets/hero_bg.png'
import trainer1 from '../assets/trainer_1.png'
import trainer3 from '../assets/trainer_3.png'

function Programs() {
  const programs = [
    {
      title: 'Weight Loss',
      desc: 'High-intensity interval routines and fat-burning blueprints designed to shed pounds and tone your body.',
      bg: heroBg,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
        </svg>
      )
    },
    {
      title: 'Muscle Building',
      desc: 'Hypertrophy focused lifting programs, strength progression blocks, and power training to build pure muscle.',
      bg: trainer3,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <path d="M20.57 14.86L22 13.43l-1.43-1.43-1.43 1.43 1.43 1.43zM3.43 9.14L2 10.57l1.43 1.43 1.43-1.43L3.43 9.14zM23 10h-2V7h2V5h-2V2h-2v3h-3V2h-2v3h-2V2H8v3H6V2H4v3H2v2h2v3H2v2h2v3H2v2h2v3h2v-3h2v3h2v-3h2v3h2v-3h2v3h2v-3h2v3h2v-2h-2v-3h2v-2h-2v-3h2v-2zM6 17v-4h2v4H6zm4 0v-4h4v4h-4zm6 0h-2v-4h2v4zm2-6h-2V7h2v4zm-4 0h-4V7h4v4zM8 11H6V7h2v4z"/>
        </svg>
      )
    },
    {
      title: 'Cardio Training',
      desc: 'Endurance workouts, circuit drills, and oxygenation pacing routines to boost cardiovascular stamina.',
      bg: heroBg,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
        </svg>
      )
    },
    {
      title: 'Personal Coaching',
      desc: '1-on-1 intensive session schedules with expert feedback, tracking metrics, and custom posture adjustments.',
      bg: trainer1,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
        </svg>
      )
    }
  ]

  const handleProgramClick = () => {
    const el = document.getElementById('pricing')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="programs">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Our Expertise</span>
          <h2 className="section-title">Workout <span>Programs</span></h2>
          <p className="section-desc">
            Explore diverse training categories crafted to accommodate different goal timelines and intensity levels.
          </p>
        </div>

        <div className="programs-grid">
          {programs.map((program, idx) => (
            <div key={idx} className="program-card" onClick={handleProgramClick}>
              <div 
                className="program-bg" 
                style={{ backgroundImage: `url(${program.bg})` }}
              ></div>
              <div className="program-content">
                <div className="program-icon">
                  {program.icon}
                </div>
                <h3>{program.title}</h3>
                <p>{program.desc}</p>
                <span className="program-link">
                  Learn More
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                    <path d="M5 13h11.86l-5.43 5.43 1.42 1.42L21.14 12l-8.29-8.29-1.42 1.42L16.86 11H5v2z"/>
                  </svg>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Decorative Blur Glow */}
      <div className="glow-blur" style={{ top: '20%', right: '5%', width: '300px', height: '300px', background: 'rgba(255, 69, 0, 0.08)' }}></div>
    </section>
  )
}

export default Programs
