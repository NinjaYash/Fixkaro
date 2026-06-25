import { useEffect, useRef, useState } from 'react'

function TrustStats() {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const stats = [
    { number: '1,200+', label: 'Verified Professionals' },
    { number: '50,000+', label: 'Happy Customers' },
    { number: '4.8★', label: 'Average Rating' },
    { number: '98%', label: 'Satisfaction Rate' },
  ]

  return (
    <section className="trust-stats" ref={ref} id="trust-stats">
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat) => (
            <div className={`stat-item ${isVisible ? 'animate-fade-in-up' : ''}`} key={stat.label}>
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TrustStats
