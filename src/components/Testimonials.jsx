const testimonials = [
  {
    text: "Fixkaroo made finding a reliable electrician so easy! The professional arrived on time, was ID verified, and did an excellent job rewiring our living room. Best experience ever!",
    author: 'Ananya Gupta',
    role: 'Homeowner, Mumbai',
    initials: 'AG',
    rating: 5,
  },
  {
    text: "I was worried about letting strangers into my home, but Fixkaroo's verification process gave me total peace of mind. The cleaner was professional, thorough, and very friendly.",
    author: 'Rahul Mehta',
    role: 'Apartment Renter, Delhi',
    initials: 'RM',
    rating: 5,
  },
  {
    text: "As a plumber on Fixkaroo, I get steady job requests without any marketing effort. The app handles scheduling, payments, and even helps me build my reputation through honest reviews.",
    author: 'Suresh Yadav',
    role: 'Professional Plumber',
    initials: 'SY',
    rating: 5,
  },
]

function Testimonials() {
  return (
    <section className="section" id="testimonials" style={{ background: 'var(--gray-50)' }}>
      <div className="container">
        <h2 className="section-title">
          What People <span className="gradient-text">Say</span>
        </h2>
        <p className="section-subtitle">
          Real stories from our customers and service professionals
        </p>

        <div className="testimonials-grid">
          {testimonials.map((t) => (
            <div className="testimonial-card" key={t.author}>
              <div className="testimonial-quote">"</div>
              <p className="testimonial-text">{t.text}</p>
              <div className="pro-rating" style={{ justifyContent: 'flex-start', marginBottom: '1rem' }}>
                <span className="stars">{'★'.repeat(t.rating)}</span>
              </div>
              <div className="testimonial-author">
                <div className="testimonial-avatar">{t.initials}</div>
                <div className="testimonial-info">
                  <h4>{t.author}</h4>
                  <p>{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
