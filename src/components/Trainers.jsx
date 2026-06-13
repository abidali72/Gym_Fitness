import trainer1 from '../assets/trainer_1.png'
import trainer2 from '../assets/trainer_2.png'
import trainer3 from '../assets/trainer_3.png'

function Trainers() {
  const trainers = [
    {
      name: 'Marcus Vance',
      specialty: 'Elite Strength & Hypertrophy',
      img: trainer1,
      socials: { twitter: '#', instagram: '#', linkedin: '#' }
    },
    {
      name: 'Elena Rostova',
      specialty: 'Cardio, HIIT & Core Conditioning',
      img: trainer2,
      socials: { twitter: '#', instagram: '#', linkedin: '#' }
    },
    {
      name: 'David Sterling',
      specialty: 'Nutrition & Body Recomposition',
      img: trainer3,
      socials: { twitter: '#', instagram: '#', linkedin: '#' }
    }
  ]

  return (
    <section id="trainers" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">The Dream Team</span>
          <h2 className="section-title">Expert <span>Trainers</span></h2>
          <p className="section-desc">
            Learn from champion athletes and certified physiologists who bring years of elite coaching experience to your side.
          </p>
        </div>

        <div className="trainers-grid">
          {trainers.map((trainer, idx) => (
            <div key={idx} className="trainer-card glass">
              <div className="trainer-img-wrapper">
                <img src={trainer.img} alt={trainer.name} className="trainer-img" />
                <div className="trainer-overlay">
                  <div className="trainer-socials">
                    <a href={trainer.socials.twitter} aria-label={`${trainer.name} Twitter`}>
                      <svg viewBox="0 0 24 24">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                      </svg>
                    </a>
                    <a href={trainer.socials.instagram} aria-label={`${trainer.name} Instagram`}>
                      <svg viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                      </svg>
                    </a>
                    <a href={trainer.socials.linkedin} aria-label={`${trainer.name} LinkedIn`}>
                      <svg viewBox="0 0 24 24">
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
              <div className="trainer-info">
                <h3>{trainer.name}</h3>
                <p>{trainer.specialty}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Decorative Blur Glow */}
      <div className="glow-blur" style={{ bottom: '20%', right: '5%', width: '300px', height: '300px', background: 'rgba(255, 69, 0, 0.05)' }}></div>
    </section>
  )
}

export default Trainers
