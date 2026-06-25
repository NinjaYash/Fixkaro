import { useState, useEffect } from 'react'
import { useSearchParams, useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useBookings } from '../contexts/BookingContext'

const allServices = [
  { icon: '🔧', name: 'Pipe Leak Repair', category: 'Plumbing', price: 299 },
  { icon: '🚿', name: 'Bathroom Fitting', category: 'Plumbing', price: 799 },
  { icon: '🚽', name: 'Drain Cleaning', category: 'Plumbing', price: 399 },
  { icon: '⚡', name: 'Wiring Repair', category: 'Electrical', price: 449 },
  { icon: '💡', name: 'Light Installation', category: 'Electrical', price: 249 },
  { icon: '🔌', name: 'Switchboard Repair', category: 'Electrical', price: 349 },
  { icon: '🧹', name: 'Deep Home Cleaning', category: 'Cleaning', price: 1499 },
  { icon: '🧼', name: 'Sofa & Carpet Clean', category: 'Cleaning', price: 899 },
  { icon: '🪣', name: 'Kitchen Deep Clean', category: 'Cleaning', price: 999 },
  { icon: '❄️', name: 'AC Service', category: 'AC Repair', price: 499 },
  { icon: '🌡️', name: 'AC Installation', category: 'AC Repair', price: 1299 },
  { icon: '🔧', name: 'AC Gas Refill', category: 'AC Repair', price: 1999 },
  { icon: '🎨', name: 'Room Painting', category: 'Painting', price: 2499 },
  { icon: '🖌️', name: 'Texture Painting', category: 'Painting', price: 3999 },
  { icon: '🪚', name: 'Furniture Repair', category: 'Carpentry', price: 599 },
  { icon: '🚪', name: 'Door Repair', category: 'Carpentry', price: 449 },
  { icon: '🪲', name: 'Cockroach Control', category: 'Pest Control', price: 799 },
  { icon: '🐜', name: 'Termite Treatment', category: 'Pest Control', price: 2999 },
  { icon: '🔩', name: 'Washing Machine Repair', category: 'Appliance Repair', price: 499 },
  { icon: '🧊', name: 'Refrigerator Repair', category: 'Appliance Repair', price: 599 },
]

const timeSlots = [
  '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
  '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM',
  '05:00 PM', '06:00 PM', '07:00 PM',
]

function Booking() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { addBooking } = useBookings()

  const prefilledService = searchParams.get('service') || ''

  const [selectedService, setSelectedService] = useState(prefilledService)
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  useEffect(() => {
    if (prefilledService) {
      setSelectedService(prefilledService)
    }
  }, [prefilledService])

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!user) {
      navigate('/login', { replace: true })
    } else {
      if (!phone) {
         setPhone(user.user_metadata?.phone || user.phone || '')
      }
    }
  }, [user, navigate])

  const serviceObj = allServices.find((s) => s.name === selectedService)

  // Get min date (today)
  const today = new Date()
  const minDate = today.toISOString().split('T')[0]
  // Get max date (30 days from now)
  const maxDate = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]

  const validate = () => {
    const newErrors = {}
    if (!selectedService) newErrors.service = 'Please select a service'
    if (!selectedDate) newErrors.date = 'Please select a date'
    if (!selectedTime) newErrors.time = 'Please select a time slot'
    if (!phone.trim()) newErrors.phone = 'Please enter your phone number'
    if (!address.trim()) newErrors.address = 'Please enter your address'
    else if (address.trim().length < 10) newErrors.address = 'Address must be at least 10 characters'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setIsSubmitting(true)

    try {
      await addBooking({
        serviceName: selectedService,
        serviceIcon: serviceObj?.icon || '🔧',
        serviceCategory: serviceObj?.category || '',
        servicePrice: serviceObj?.price || 0,
        date: selectedDate,
        time: selectedTime,
        phone: phone.trim(),
        address: address.trim(),
      })

      setShowSuccess(true)

      setTimeout(() => {
        navigate('/my-bookings')
      }, 1800)
    } catch (error) {
      console.error("Failed to add booking", error)
      setIsSubmitting(false)
      // Optionally set an error state here to show user
    }
  }

  const formatDate = (dateStr) => {
    if (!dateStr) return ''
    const d = new Date(dateStr + 'T00:00:00')
    return d.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
  }

  if (!user) return null

  return (
    <>
      <section className="page-hero" id="booking-hero">
        <div className="container">
          <h1>Book a Service</h1>
          <p>Schedule your home service in just a few simple steps. Pick your service, date, and time.</p>
        </div>
      </section>

      <section className="section booking-page" id="booking-form-section">
        <div className="container">
          <div className="booking-layout">
            {/* Booking Form */}
            <div className="booking-form-card">
              {showSuccess ? (
                <div className="booking-success-state">
                  <div className="success-icon-big">✅</div>
                  <h2>Booking Confirmed!</h2>
                  <p>Your service has been booked successfully. Redirecting to your bookings...</p>
                  <div className="success-loader">
                    <div className="success-loader-bar"></div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <h2 className="booking-form-title">
                    <span className="booking-form-icon">📋</span>
                    Service Details
                  </h2>

                  {/* Service Selection */}
                  <div className={`form-group ${errors.service ? 'has-error' : ''}`}>
                    <label htmlFor="booking-service">Service</label>
                    <div className="custom-select-wrapper">
                      <select
                        id="booking-service"
                        value={selectedService}
                        onChange={(e) => {
                          setSelectedService(e.target.value)
                          if (errors.service) setErrors((prev) => ({ ...prev, service: '' }))
                        }}
                      >
                        <option value="">— Select a service —</option>
                        {allServices.map((s) => (
                          <option key={s.name} value={s.name}>
                            {s.icon} {s.name} — ₹{s.price}
                          </option>
                        ))}
                      </select>
                    </div>
                    {errors.service && <span className="field-error">{errors.service}</span>}
                  </div>

                  {/* Selected Service Preview */}
                  {serviceObj && (
                    <div className="selected-service-preview">
                      <div className="ssp-icon">{serviceObj.icon}</div>
                      <div className="ssp-info">
                        <div className="ssp-name">{serviceObj.name}</div>
                        <div className="ssp-meta">
                          <span className="ssp-category">{serviceObj.category}</span>
                          <span className="ssp-price">₹{serviceObj.price} onwards</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Date Selection */}
                  <div className={`form-group ${errors.date ? 'has-error' : ''}`}>
                    <label htmlFor="booking-date">📅 Preferred Date</label>
                    <input
                      type="date"
                      id="booking-date"
                      value={selectedDate}
                      min={minDate}
                      max={maxDate}
                      onChange={(e) => {
                        setSelectedDate(e.target.value)
                        if (errors.date) setErrors((prev) => ({ ...prev, date: '' }))
                      }}
                    />
                    {selectedDate && (
                      <span className="date-preview">{formatDate(selectedDate)}</span>
                    )}
                    {errors.date && <span className="field-error">{errors.date}</span>}
                  </div>

                  {/* Time Slot Selection */}
                  <div className={`form-group ${errors.time ? 'has-error' : ''}`}>
                    <label>🕐 Choose Time Slot</label>
                    <div className="time-slot-grid">
                      {timeSlots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          className={`time-slot-btn ${selectedTime === slot ? 'active' : ''}`}
                          onClick={() => {
                            setSelectedTime(slot)
                            if (errors.time) setErrors((prev) => ({ ...prev, time: '' }))
                          }}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                    {errors.time && <span className="field-error">{errors.time}</span>}
                  </div>

                  {/* Phone Number */}
                  <div className={`form-group ${errors.phone ? 'has-error' : ''}`}>
                    <label htmlFor="booking-phone">📞 Contact Number</label>
                    <input
                      type="tel"
                      id="booking-phone"
                      placeholder="Enter your phone number"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value)
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }))
                      }}
                    />
                    {errors.phone && <span className="field-error">{errors.phone}</span>}
                  </div>

                  {/* Address */}
                  <div className={`form-group ${errors.address ? 'has-error' : ''}`}>
                    <label htmlFor="booking-address">📍 Service Address</label>
                    <textarea
                      id="booking-address"
                      placeholder="Enter your full address (house/flat no, street, landmark, city, pincode)"
                      value={address}
                      onChange={(e) => {
                        setAddress(e.target.value)
                        if (errors.address) setErrors((prev) => ({ ...prev, address: '' }))
                      }}
                      rows={3}
                    />
                    {errors.address && <span className="field-error">{errors.address}</span>}
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className={`btn btn-primary btn-lg booking-submit-btn ${isSubmitting ? 'loading' : ''}`}
                    disabled={isSubmitting}
                    id="book-now-btn"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="btn-spinner"></span>
                        Booking...
                      </>
                    ) : (
                      <>Book Now — {serviceObj ? `₹${serviceObj.price}` : 'Select Service'}</>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Booking Summary Sidebar */}
            <aside className="booking-summary-sidebar">
              <div className="summary-card">
                <h3>📝 Booking Summary</h3>
                <div className="summary-items">
                  <div className="summary-row">
                    <span className="summary-label">Service</span>
                    <span className="summary-value">{selectedService || '—'}</span>
                  </div>
                  <div className="summary-row">
                    <span className="summary-label">Date</span>
                    <span className="summary-value">{selectedDate ? formatDate(selectedDate) : '—'}</span>
                  </div>
                  <div className="summary-row">
                    <span className="summary-label">Time</span>
                    <span className="summary-value">{selectedTime || '—'}</span>
                  </div>
                  <div className="summary-row">
                    <span className="summary-label">Address</span>
                    <span className="summary-value summary-address">{address.trim() || '—'}</span>
                  </div>
                  <div className="summary-divider"></div>
                  <div className="summary-row summary-total">
                    <span className="summary-label">Estimated Price</span>
                    <span className="summary-value">{serviceObj ? `₹${serviceObj.price}` : '—'}</span>
                  </div>
                </div>
              </div>

              <div className="summary-info-card">
                <div className="info-icon">🛡️</div>
                <h4>100% Satisfaction Guaranteed</h4>
                <p>If you're not satisfied, we'll send another professional at no extra cost.</p>
              </div>

              <div className="summary-info-card">
                <div className="info-icon">⏰</div>
                <h4>Free Rescheduling</h4>
                <p>Change your booking date or time up to 2 hours before the appointment.</p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}

export default Booking
