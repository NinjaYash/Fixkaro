import { Link } from 'react-router-dom'

function About() {
  const values = [
    {
      icon: '🛡️',
      title: 'Trust & Safety',
      description: 'Every professional is ID-verified, background-checked, and rated by real customers. Your safety is our top priority.',
    },
    {
      icon: '⚡',
      title: 'Speed & Reliability',
      description: 'Book a service in minutes and get a verified professional at your door. We ensure punctual, reliable service every time.',
    },
    {
      icon: '💯',
      title: 'Transparent Pricing',
      description: 'No hidden charges, no surprises. See the full price upfront before you book, with genuine customer reviews.',
    },
    {
      icon: '🤝',
      title: 'Fair Opportunities',
      description: 'We empower service professionals with steady work, digital tools, fair pay, and a platform to build their reputation.',
    },
    {
      icon: '📱',
      title: 'Technology First',
      description: 'Built on modern tech for seamless booking, real-time tracking, secure payments, and instant communication.',
    },
    {
      icon: '💚',
      title: 'Customer Obsessed',
      description: 'From the first search to post-service follow-up, every touchpoint is designed to delight and reassure our customers.',
    },
  ]

  const team = [
    { name: 'Pushpendra Sharma', role: 'CEO & Co-Founder', emoji: '👨‍💼' },
    { name: 'Manish Singh Solanki', role: 'CTO & Co-Founder', emoji: '👩‍💻' },
    { name: 'Kishore kumar', role: 'Head of Design', emoji: '👩‍🎨' },
  ]

  return (
    <>
      <section className="page-hero" id="about-hero">
        <div className="container">
          <h1>About Fixkaroo</h1>
          <p>Simplifying home services through trust, technology, and verified professionals.</p>
        </div>
      </section>

      {/* Mission */}
      <section className="section" id="about-mission">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2>Our <span className="gradient-text">Mission</span></h2>
              <p>
                To simplify home service discovery and booking by providing a trusted, fast,
                and seamless platform that connects customers with verified professionals
                for repairs, cleaning, and appliance maintenance.
              </p>
              <p>
                We believe everyone deserves access to reliable home services without the
                stress of finding trustworthy professionals. That's why we've built Fixkaroo —
                a marketplace where every provider is vetted, every price is transparent, and
                every booking is convenient.
              </p>
              <Link to="/services" className="btn btn-primary btn-lg" style={{ marginTop: 'var(--space-4)' }}>
                Explore Services →
              </Link>
            </div>
            <div className="about-image">
              <div style={{
                width: '100%',
                height: '400px',
                background: 'var(--hero-gradient)',
                borderRadius: 'var(--radius-2xl)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 'var(--space-6)',
                padding: 'var(--space-8)'
              }}>
                <img src="/logo.png" alt="Fixkaroo" style={{ height: '80px', filter: 'brightness(10)' }} />
                <div style={{ color: 'rgba(255,255,255,0.8)', textAlign: 'center', fontSize: 'var(--font-size-lg)' }}>
                  Trusted by 50,000+ homeowners across India
                </div>
                <div style={{ display: 'flex', gap: 'var(--space-8)' }}>
                  {[{ n: '1.2K+', l: 'Pros' }, { n: '50K+', l: 'Bookings' }, { n: '4.8★', l: 'Rating' }].map(s => (
                    <div key={s.l} style={{ textAlign: 'center', color: 'white' }}>
                      <div style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 800 }}>{s.n}</div>
                      <div style={{ fontSize: 'var(--font-size-sm)', opacity: 0.7 }}>{s.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section" id="about-values" style={{ background: 'var(--gray-50)' }}>
        <div className="container">
          <h2 className="section-title">
            Our <span className="gradient-text">Values</span>
          </h2>
          <p className="section-subtitle">
            The principles that guide every decision we make and every service we deliver.
          </p>

          <div className="values-grid">
            {values.map((v) => (
              <div className="value-card" key={v.title}>
                <div className="value-icon">{v.icon}</div>
                <h3>{v.title}</h3>
                <p>{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section" id="about-team">
        <div className="container">
          <h2 className="section-title">
            Meet Our <span className="gradient-text">Team</span>
          </h2>
          <p className="section-subtitle">
            Passionate people building the future of home services
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--space-6)' }}>
            {team.map((member) => (
              <div className="card" key={member.name} style={{ textAlign: 'center', padding: 'var(--space-8)' }}>
                <div style={{
                  width: '80px',
                  height: '80px',
                  margin: '0 auto var(--space-4)',
                  borderRadius: 'var(--radius-full)',
                  background: 'var(--brand-gradient)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2.5rem',
                  boxShadow: 'var(--shadow-green)',
                }}>
                  {member.emoji}
                </div>
                <h3 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 700, marginBottom: 'var(--space-1)' }}>{member.name}</h3>
                <p style={{ color: 'var(--green-600)', fontWeight: 500, fontSize: 'var(--font-size-sm)' }}>{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default About
