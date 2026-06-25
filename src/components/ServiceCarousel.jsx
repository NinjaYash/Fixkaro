import React from 'react'
import { Link } from 'react-router-dom'

function ServiceCarousel({ title, showSeeAll = false, items }) {
  return (
    <section className="carousel-section">
      <div className="container">
        <div className="carousel-header">
          <h2 className="carousel-title">{title}</h2>
          {showSeeAll && (
            <Link to="/services" className="carousel-see-all">See all</Link>
          )}
        </div>
        
        <div className="carousel-container">
          {items.map((item, index) => (
            <div className="carousel-card" key={index}>
              <div className="carousel-image" style={{ background: item.bg || 'var(--gray-100)' }}>
                {item.image ? (
                  <img src={item.image} alt={item.title} />
                ) : (
                  item.emoji
                )}
              </div>
              <div className="carousel-title-text">{item.title}</div>
              <div className="carousel-rating">
                <span style={{color: 'var(--gray-900)'}}>★</span>
                <span>{item.rating}</span>
                <span>({item.reviews})</span>
              </div>
              <div className="carousel-price">
                ₹{item.price}
                {item.originalPrice && (
                  <span className="carousel-price-strike">₹{item.originalPrice}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServiceCarousel
