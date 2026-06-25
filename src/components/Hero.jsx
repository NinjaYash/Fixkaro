import { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Hero() {
  const [searchQuery, setSearchQuery] = useState('')
  const [location, setLocation] = useState('')
  const [showLocations, setShowLocations] = useState(false)
  const locations = ['Kharar', 'Mohali', 'Chandigarh']
  const navigate = useNavigate()
  const locationRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(event) {
      if (locationRef.current && !locationRef.current.contains(event.target)) {
        setShowLocations(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [locationRef])

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/services?search=${encodeURIComponent(searchQuery)}`)
    } else {
      navigate('/services')
    }
  }

  return (
    <section className="hero" id="hero">
      <div className="container hero-content">
        <div className="hero-text">


          <h1>
            Expert Home<br />
            Services at Your<br />
            <span className="highlight">Doorstep</span>
          </h1>

          <p>
            Book verified professionals for plumbing, electrical, cleaning and more.
            Fast, reliable, and transparent pricing — every single time.
          </p>

          <div className="hero-search-pill">
            <div className="search-field" ref={locationRef} style={{ position: 'relative' }}>
              <span className="icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              </span>
              <input
                type="text"
                placeholder="Your location"
                className="location-input"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                onFocus={() => setShowLocations(true)}
              />
              {showLocations && (
                <div style={{
                  position: 'absolute',
                  top: '100%',
                  left: 0,
                  width: '100%',
                  background: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '0.5rem',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                  zIndex: 50,
                  marginTop: '0.5rem',
                  padding: '0.5rem 0'
                }}>
                  {locations.filter(l => l.toLowerCase().includes(location.toLowerCase())).map(loc => (
                    <div 
                      key={loc}
                      onClick={() => { setLocation(loc); setShowLocations(false); }}
                      className="location-dropdown-item"
                    >
                      {loc}
                    </div>
                  ))}
                  {locations.filter(l => l.toLowerCase().includes(location.toLowerCase())).length === 0 && (
                    <div style={{ padding: '0.75rem 1rem', color: '#6b7280' }}>No locations found</div>
                  )}
                </div>
              )}
            </div>
            <div className="search-divider"></div>
            <div className="search-field">
              <span className="icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              </span>
              <input
                type="text"
                placeholder="What do you need help with?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                id="hero-search-input"
              />
            </div>
            <button type="button" onClick={handleSearch} id="hero-search-btn" className="search-submit">
              Search
            </button>
          </div>


        </div>

        <div className="hero-visual">
          <div className="hero-image-container">
            <div style={{
              width: '100%',
              height: '420px',
              borderRadius: '1.5rem',
              background: 'linear-gradient(135deg, var(--green-50), var(--white))',
              border: '1px solid var(--green-100)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-lg)'
            }}>
              <img
                src="/logo.png"
                alt="Fixkaroo Home Services"
                style={{
                  width: '80%',
                  maxWidth: '320px'
                }}
              />
            </div>

            {/* Floating cards */}
            <div className="floating-card card-1">
              <div className="icon-circle" style={{ background: '#ecfdf5' }}>🔧</div>
              <div className="fc-text">
                <div className="fc-title">Plumber Booked!</div>
                <div className="fc-sub">Arriving in 30 min</div>
              </div>
            </div>

            <div className="floating-card card-2">
              <div className="icon-circle" style={{ background: '#fef3c7' }}>⭐</div>
              <div className="fc-text">
                <div className="fc-title">5.0 Rating</div>
                <div className="fc-sub">Excellent Service</div>
              </div>
            </div>

            <div className="floating-card card-3">
              <div className="icon-circle" style={{ background: '#ede9fe' }}>✅</div>
              <div className="fc-text">
                <div className="fc-title">ID Verified</div>
                <div className="fc-sub">Background Checked</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
