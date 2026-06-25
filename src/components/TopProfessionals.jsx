const professionals = [
  {
    name: 'Amit Sharma',
    specialty: 'Master Electrician',
    rating: 4.9,
    reviews: 2,
    jobs: 1,
    years: 8,
    avatar: '👨‍🔧',
    gradient: 'linear-gradient(135deg, #059669, #10b981)',
  },
  {
    name: 'Priya Patel',
    specialty: 'Professional Cleaner',
    rating: 4.8,
    reviews: 1,
    jobs: 4,
    years: 5,
    avatar: '👩‍💼',
    gradient: 'linear-gradient(135deg, #0ea5e9, #38bdf8)',
  },
  {
    name: 'Rajesh Kumar',
    specialty: 'Licensed Plumber',
    rating: 4.9,
    reviews: 1,
    jobs: 1,
    years: 12,
    avatar: '👨‍🏭',
    gradient: 'linear-gradient(135deg, #8b5cf6, #a78bfa)',
  },
]

function TopProfessionals() {
  const renderStars = (rating) => {
    const full = Math.floor(rating)
    const stars = []
    for (let i = 0; i < full; i++) stars.push('★')
    if (rating % 1 >= 0.5) stars.push('★')
    return stars.join('')
  }

  return (
    <section className="section" id="top-professionals">
      <div className="container">
        <h2 className="section-title">
          Top Rated <span className="gradient-text">Professionals</span>
        </h2>
        <p className="section-subtitle">
          Our highest-rated, verified service providers — trusted by thousands of homeowners.
        </p>

        <div className="professionals-grid">
          {professionals.map((pro) => (
            <div className="pro-card" key={pro.name}>
              <div className="pro-card-header" style={{ background: pro.gradient }}>
                <div className="pro-avatar">
                  <span style={{ fontSize: '2.5rem' }}>{pro.avatar}</span>
                </div>
                <div className="verified-badge">✓</div>
              </div>
              <div className="pro-card-body">
                <h3>{pro.name}</h3>
                <div className="pro-specialty">{pro.specialty}</div>
                <div className="pro-rating">
                  <span className="stars">{renderStars(pro.rating)}</span>
                  <span className="rating-text">{pro.rating} ({pro.reviews} reviews)</span>
                </div>
                <div className="pro-stats">
                  <div className="pro-stat-item">
                    <div className="value">{pro.jobs}+</div>
                    <div className="label">Jobs Done</div>
                  </div>
                  <div className="pro-stat-item">
                    <div className="value">{pro.years} yrs</div>
                    <div className="label">Experience</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TopProfessionals
