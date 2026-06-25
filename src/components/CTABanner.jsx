import { Link } from 'react-router-dom'

function CTABanner() {
  return (
    <section className="section" id="cta-banner">
      <div className="cta-banner">
        <h2>Are You a Skilled Professional?</h2>
        <p>
          Join 1,200+ verified service providers on Fixkaroo. Get steady job
          requests, manage your schedule, and grow your business — all with 
          zero marketing costs.
        </p>
        <div className="cta-buttons">
          <Link to="/login" className="btn btn-accent btn-lg">
            🚀 Join as Professional
          </Link>
          <Link to="/about" className="btn btn-outline btn-lg" style={{ borderColor: 'rgba(255,255,255,0.3)', color: 'white' }}>
            Learn More
          </Link>
        </div>
      </div>
    </section>
  )
}

export default CTABanner
