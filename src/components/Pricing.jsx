function Pricing() {
  const plans = [
    {
      name: 'Basic Plan',
      price: '29',
      features: [
        { text: 'Access to Gym Facilities', included: true },
        { text: 'Standard Gym Equipment', included: true },
        { text: 'Locker room access', included: true },
        { text: '1 Free Fitness Assessment', included: true },
        { text: 'Personal Coach Guidance', included: false },
        { text: 'Customized Nutrition Plans', included: false },
        { text: 'Mobile App Pro Features', included: false }
      ],
      popular: false
    },
    {
      name: 'Standard Plan',
      price: '49',
      features: [
        { text: 'Access to Gym Facilities', included: true },
        { text: 'Standard Gym Equipment', included: true },
        { text: 'Locker room access', included: true },
        { text: 'Monthly Fitness Assessment', included: true },
        { text: 'Personal Coach Guidance', included: true },
        { text: 'Customized Nutrition Plans', included: true },
        { text: 'Mobile App Pro Features', included: false }
      ],
      popular: true // Most Popular
    },
    {
      name: 'Premium Plan',
      price: '89',
      features: [
        { text: 'Access to Gym Facilities', included: true },
        { text: 'Standard Gym Equipment', included: true },
        { text: 'Locker room access', included: true },
        { text: 'Weekly Assessment & Analysis', included: true },
        { text: '24/7 Personal Coach Guidance', included: true },
        { text: 'Customized Nutrition Plans', included: true },
        { text: 'Mobile App Pro Features', included: true }
      ],
      popular: false
    }
  ]

  return (
    <section id="pricing">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Membership Plans</span>
          <h2 className="section-title">Select Your <span>Plan</span></h2>
          <p className="section-desc">
            Choose a plan that fits your schedule, frequency, and personal wellness goals. No hidden fees.
          </p>
        </div>

        <div className="pricing-grid">
          {plans.map((plan, idx) => (
            <div 
              key={idx} 
              className={`pricing-card glass ${plan.popular ? 'popular' : 'glass-hover'}`}
            >
              {plan.popular && <span className="popular-badge">Most Popular</span>}
              
              <div className="plan-header">
                <h3>{plan.name}</h3>
                <div className="plan-price">
                  ${plan.price}<span>/mo</span>
                </div>
              </div>

              <ul className="plan-features">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className={feature.included ? '' : 'disabled'}>
                    {feature.included ? (
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
                      </svg>
                    )}
                    {feature.text}
                  </li>
                ))}
              </ul>

              <button className={`btn ${plan.popular ? 'btn-primary' : 'btn-secondary'}`} style={{ width: '100%' }}>
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
      
      {/* Decorative ambient background blur */}
      <div className="glow-blur" style={{ top: '30%', left: '5%', width: '400px', height: '400px', background: 'rgba(255, 69, 0, 0.05)' }}></div>
    </section>
  )
}

export default Pricing
