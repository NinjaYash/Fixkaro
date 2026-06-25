function HowItWorks() {
  const steps = [
    {
      number: 1,
      icon: '🔍',
      title: 'Search & Choose',
      description: 'Browse categories or search for the service you need. Compare prices, ratings and availability.',
    },
    {
      number: 2,
      icon: '📅',
      title: 'Book & Schedule',
      description: 'Pick your preferred date and time. Confirm booking with upfront transparent pricing.',
    },
    {
      number: 3,
      icon: '✅',
      title: 'Sit Back & Relax',
      description: 'A verified professional arrives at your door. Pay securely after service completion.',
    },
  ]

  return (
    <section className="section how-it-works" id="how-it-works">
      <div className="container">
        <h2 className="section-title">
          How It <span className="gradient-text">Works</span>
        </h2>
        <p className="section-subtitle">
          Getting professional help for your home is as easy as 1-2-3
        </p>

        <div className="steps-container">
          {steps.map((step) => (
            <div className="step-card" key={step.number}>
              <div className="step-number-bg">0{step.number}</div>
              <div className="step-icon-wrapper">
                <div className="step-icon">{step.icon}</div>
              </div>
              <div className="step-content">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
