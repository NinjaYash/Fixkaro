import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const allServices = [
  { icon: '🔧', name: 'Pipe Leak Repair', category: 'Plumbing', price: 299, rating: 4.8, reviews: 234, desc: 'Quick fix for leaking pipes, faucets and joints. Includes inspection and part replacement.' },
  { icon: '🚿', name: 'Bathroom Fitting', category: 'Plumbing', price: 799, rating: 4.7, reviews: 156, desc: 'Complete bathroom fixture installation — showers, taps, basins and drainage setup.' },
  { icon: '🚽', name: 'Drain Cleaning', category: 'Plumbing', price: 399, rating: 4.6, reviews: 189, desc: 'Professional drain unclogging using advanced equipment. Kitchen and bathroom drains.' },
  { icon: '⚡', name: 'Wiring Repair', category: 'Electrical', price: 449, rating: 4.9, reviews: 312, desc: 'Safe electrical wiring repair and replacement by licensed electricians.' },
  { icon: '💡', name: 'Light Installation', category: 'Electrical', price: 249, rating: 4.8, reviews: 267, desc: 'Install ceiling lights, chandeliers, LED panels and smart lighting systems.' },
  { icon: '🔌', name: 'Switchboard Repair', category: 'Electrical', price: 349, rating: 4.7, reviews: 198, desc: 'MCB/switchboard troubleshooting, replacement and safety upgrades.' },
  { icon: '🧹', name: 'Deep Home Cleaning', category: 'Cleaning', price: 1499, rating: 4.9, reviews: 456, desc: 'Complete deep cleaning — kitchen, bathrooms, bedrooms and living areas.' },
  { icon: '🧼', name: 'Sofa & Carpet Clean', category: 'Cleaning', price: 899, rating: 4.8, reviews: 178, desc: 'Professional steam cleaning for sofas, carpets and upholstery fabrics.' },
  { icon: '🪣', name: 'Kitchen Deep Clean', category: 'Cleaning', price: 999, rating: 4.7, reviews: 234, desc: 'Intensive kitchen cleaning — chimney, stove, countertops and cabinets.' },
  { icon: '❄️', name: 'AC Service', category: 'AC Repair', price: 499, rating: 4.8, reviews: 534, desc: 'Complete AC servicing — gas check, filter cleaning, and performance optimization.' },
  { icon: '🌡️', name: 'AC Installation', category: 'AC Repair', price: 1299, rating: 4.7, reviews: 198, desc: 'Professional split/window AC installation with piping and setup.' },
  { icon: '🔧', name: 'AC Gas Refill', category: 'AC Repair', price: 1999, rating: 4.6, reviews: 145, desc: 'Complete gas refill with leak detection and performance testing.' },
  { icon: '🎨', name: 'Room Painting', category: 'Painting', price: 2499, rating: 4.8, reviews: 189, desc: 'Professional room painting with premium paints. Includes wall prep and finishing.' },
  { icon: '🖌️', name: 'Texture Painting', category: 'Painting', price: 3999, rating: 4.9, reviews: 87, desc: 'Designer texture and accent wall painting for elegant interiors.' },
  { icon: '🪚', name: 'Furniture Repair', category: 'Carpentry', price: 599, rating: 4.7, reviews: 156, desc: 'Fix broken furniture — chairs, tables, shelves and cabinet hinges.' },
  { icon: '🚪', name: 'Door Repair', category: 'Carpentry', price: 449, rating: 4.6, reviews: 123, desc: 'Door frame fixing, hinge repair, lock installation and alignment.' },
  { icon: '🪲', name: 'Cockroach Control', category: 'Pest Control', price: 799, rating: 4.7, reviews: 234, desc: 'Gel and spray treatment for cockroach elimination. 30-day warranty.' },
  { icon: '🐜', name: 'Termite Treatment', category: 'Pest Control', price: 2999, rating: 4.8, reviews: 167, desc: 'Professional anti-termite treatment for complete home protection.' },
  { icon: '🔩', name: 'Washing Machine Repair', category: 'Appliance Repair', price: 499, rating: 4.7, reviews: 267, desc: 'Repair all washing machine issues — motor, drum, inlet valve and PCB board.' },
  { icon: '🧊', name: 'Refrigerator Repair', category: 'Appliance Repair', price: 599, rating: 4.8, reviews: 198, desc: 'Fridge not cooling? Gas refill, compressor check and thermostat repair.' },
]

const categories = ['All', 'Plumbing', 'Electrical', 'Cleaning', 'AC Repair', 'Painting', 'Carpentry', 'Pest Control', 'Appliance Repair']

function Services() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const location = useLocation()

  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const search = params.get('search')
    if (search) {
      setSearchQuery(search)
    }
  }, [location.search])

  const filteredServices = allServices.filter((s) => {
    const matchesCategory = activeFilter === 'All' || s.category === activeFilter
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          s.category.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <>
      <section className="page-hero" id="services-hero">
        <div className="container">
          <h1>Our Services</h1>
          <p>Browse from {allServices.length}+ professional home services, all backed by verified experts.</p>
        </div>
      </section>

      <section className="section services-page" id="services-listing">
        <div className="container">
          <div className="services-layout">
            
            {/* Sidebar Navigation */}
            <aside className="services-sidebar">
              <div className="sidebar-sticky">
                <h3 className="sidebar-title">Categories</h3>
                <div className="sidebar-nav">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      className={`sidebar-link ${activeFilter === cat ? 'active' : ''}`}
                      onClick={() => setActiveFilter(cat)}
                    >
                      {cat}
                      {activeFilter === cat && <span className="active-dot"></span>}
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            {/* Main Content Area */}
            <div className="services-main-content">
              {/* Search */}
              <div className="services-search-area">
                <div className="modern-search-bar">
                  <span className="search-icon">🔍</span>
                  <input
                    type="text"
                    placeholder="Search for any service..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>

              {/* Square Cards Grid */}
              <div className="services-square-grid">
                {filteredServices.map((service) => (
                  <div className="sq-service-card" key={service.name}>
                    <div className="sq-card-header">
                      <div className="sq-card-icon">{service.icon}</div>
                      <span className="sq-card-category">{service.category}</span>
                    </div>
                    
                    <div className="sq-card-body">
                      <h3 className="sq-card-title">{service.name}</h3>
                      <p className="sq-card-desc">{service.desc}</p>
                    </div>

                    <div className="sq-card-footer">
                      <div className="sq-card-rating">
                        <span className="star">★</span> {service.rating} <span className="reviews">({service.reviews})</span>
                      </div>
                      <div className="sq-card-price">
                        ₹{service.price} <span>onwards</span>
                      </div>
                    </div>

                    {/* Hover Overlay */}
                    <div className="sq-hover-overlay">
                      <Link to={`/booking?service=${encodeURIComponent(service.name)}`} className="btn btn-primary btn-book">Book Now</Link>
                    </div>
                  </div>
                ))}
              </div>

              {filteredServices.length === 0 && (
                <div className="no-services-found">
                  <div className="empty-icon">📂</div>
                  <h3>No services found</h3>
                  <p>Try searching for something else or clearing the filter.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Services
