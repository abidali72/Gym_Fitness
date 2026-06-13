function WhyChooseUs() {
  const features = [
    {
      title: 'Certified Trainers',
      desc: 'Work with elite fitness professionals who design safe, highly effective, and result-oriented workouts tailored to your goals.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H7c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.04-.42 1.99-1.07 2.75z"/>
        </svg>
      )
    },
    {
      title: 'Modern Equipment',
      desc: 'Train with industry-leading machinery, premium free weights, advanced cardio decks, and dedicated functional workout spaces.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <path d="M20.57 14.86L22 13.43l-1.43-1.43-1.43 1.43 1.43 1.43zM3.43 9.14L2 10.57l1.43 1.43 1.43-1.43L3.43 9.14zM20 7h-2v3h-2V7H8v3H6V7H4v2h2v3H4v2h2v3h2v-3h2v3h2v-3h2v3h2v-3h2v3h2v-2h-2V9h2V7z"/>
        </svg>
      )
    },
    {
      title: 'Personalized Programs',
      desc: 'Receive customized exercise blueprints built specifically for your fitness level, body type, target goals, and timeline.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
        </svg>
      )
    },
    {
      title: 'Nutrition Guidance',
      desc: 'Optimize your results with professional dietary planners, macro targets, supplement advisory, and healthy eating guides.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
        </svg>
      )
    }
  ]

  return (
    <section id="why-us" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Core Strengths</span>
          <h2 className="section-title">Why Choose <span>Us</span></h2>
          <p className="section-desc">
            We deliver a world-class fitness experience focused on personal growth, safety, and sustainable high performance.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, idx) => (
            <div key={idx} className="feature-card glass glass-hover">
              <div className="feature-icon-wrapper">
                {feature.icon}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
      
      {/* Dynamic ambient background glow */}
      <div className="glow-blur" style={{ bottom: '10%', left: '5%', width: '300px', height: '300px', background: 'rgba(255, 69, 0, 0.05)' }}></div>
    </section>
  )
}

export default WhyChooseUs
