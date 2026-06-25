import { Link } from 'react-router-dom'

const categories = [
  { icon: '🔧', name: 'Plumbing', desc: 'Leak fixes, pipe repairs & installations', color: '#3b82f6' },
  { icon: '⚡', name: 'Electrical', desc: 'Wiring, fixtures & safety inspections', color: '#f59e0b' },
  { icon: '🧹', name: 'Cleaning', desc: 'Deep clean, regular & move-out cleaning', color: '#10b981' },
  { icon: '❄️', name: 'AC Repair', desc: 'Service, repair & installation of ACs', color: '#06b6d4' },
  { icon: '🎨', name: 'Painting', desc: 'Interior, exterior & touch-up painting', color: '#ec4899' },
  { icon: '🪚', name: 'Carpentry', desc: 'Furniture repair, cabinets & woodwork', color: '#8b5cf6' },
  { icon: '🪲', name: 'Pest Control', desc: 'Termite, cockroach & rodent treatment', color: '#ef4444' },
  { icon: '🔩', name: 'Appliance Repair', desc: 'Washing machine, fridge & microwave fixes', color: '#14b8a6' },
]

function ServiceCategories() {
  return (
    <section className="section" id="service-categories">
      <div className="container">
        <h2 className="section-title">
          Our <span className="gradient-text">Services</span>
        </h2>
        <p className="section-subtitle">
          From quick fixes to major repairs — we have verified professionals 
          for every home service you need.
        </p>

        <div className="categories-grid">
          {categories.map((cat, index) => (
            <Link to="/services" key={cat.name} className="category-card" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="category-icon" style={{ background: `${cat.color}15` }}>
                {cat.icon}
              </div>
              <h3>{cat.name}</h3>
              <p>{cat.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServiceCategories
