import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useBookings } from '../contexts/BookingContext'

function MyBookings() {
  const { user } = useAuth()
  const { bookings, cancelBooking, loading } = useBookings()
  const navigate = useNavigate()

  useEffect(() => {
    if (!user) {
      navigate('/login', { replace: true })
    }
  }, [user, navigate])

  if (!user) return null

  const formatDate = (dateStr) => {
    const d = new Date(dateStr + 'T00:00:00')
    return d.toLocaleDateString('en-IN', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })
  }

  const formatCreatedAt = (isoStr) => {
    const d = new Date(isoStr)
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) +
      ' at ' +
      d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
  }

  const getStatusClass = (status) => {
    switch (status) {
      case 'Confirmed': return 'status-confirmed'
      case 'Cancelled': return 'status-cancelled'
      case 'Completed': return 'status-completed'
      default: return 'status-pending'
    }
  }

  const handleCancel = async (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      try {
        await cancelBooking(bookingId)
      } catch (err) {
        alert("Failed to cancel booking. Please try again.")
      }
    }
  }

  return (
    <>
      <section className="page-hero" id="my-bookings-hero">
        <div className="container">
          <h1>My Bookings</h1>
          <p>Track and manage all your service bookings in one place.</p>
        </div>
      </section>

      <section className="section my-bookings-page" id="bookings-list-section">
        <div className="container">
          {loading ? (
             <div style={{ textAlign: 'center', padding: '4rem 0' }}>
               <div className="success-loader-bar" style={{ width: '200px', margin: '0 auto', background: '#e5e7eb' }}></div>
               <p style={{ marginTop: '1rem', color: 'var(--gray-500)' }}>Loading your bookings...</p>
             </div>
          ) : bookings.length === 0 ? (
            <div className="empty-bookings">
              <div className="empty-bookings-icon">📭</div>
              <h2>No bookings yet</h2>
              <p>You haven't booked any services yet. Browse our services and book your first appointment!</p>
              <Link to="/services" className="btn btn-primary btn-lg">
                Browse Services
              </Link>
            </div>
          ) : (
            <>
              <div className="bookings-stats-bar">
                <div className="bookings-stat">
                  <span className="bs-number">{bookings.length}</span>
                  <span className="bs-label">Total</span>
                </div>
                <div className="bookings-stat">
                  <span className="bs-number bs-confirmed">{bookings.filter(b => b.status === 'Confirmed').length}</span>
                  <span className="bs-label">Active</span>
                </div>
                <div className="bookings-stat">
                  <span className="bs-number bs-cancelled">{bookings.filter(b => b.status === 'Cancelled').length}</span>
                  <span className="bs-label">Cancelled</span>
                </div>
              </div>

              <div className="bookings-list">
                {bookings.map((booking, index) => (
                  <div
                    className="booking-card"
                    key={booking.id}
                    style={{ animationDelay: `${index * 0.08}s` }}
                  >
                    <div className="bc-left">
                      <div className="bc-icon">{booking.serviceIcon}</div>
                      <div className="bc-details">
                        <h3 className="bc-service-name">{booking.serviceName}</h3>
                        <div className="bc-meta">
                          <span className="bc-category">{booking.serviceCategory}</span>
                          <span className={`bc-status ${getStatusClass(booking.status)}`}>
                            {booking.status === 'Confirmed' && '●'} {booking.status}
                          </span>
                        </div>
                        <div className="bc-info-grid">
                          <div className="bc-info-item">
                            <span className="bc-info-icon">📅</span>
                            <span>{formatDate(booking.date)}</span>
                          </div>
                          <div className="bc-info-item">
                            <span className="bc-info-icon">🕐</span>
                            <span>{booking.time}</span>
                          </div>
                          <div className="bc-info-item bc-info-address">
                            <span className="bc-info-icon">📍</span>
                            <span>{booking.address}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bc-right">
                      <div className="bc-price">₹{booking.servicePrice}</div>
                      <div className="bc-booked-on">
                        Booked: {formatCreatedAt(booking.createdAt)}
                      </div>
                      <div className="bc-actions">
                        {booking.status === 'Confirmed' && (
                          <button
                            className="btn btn-outline btn-sm bc-cancel-btn"
                            onClick={() => handleCancel(booking.id)}
                          >
                            Cancel
                          </button>
                        )}
                        <Link
                          to={`/booking?service=${encodeURIComponent(booking.serviceName)}`}
                          className="btn btn-primary btn-sm"
                        >
                          Rebook
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  )
}

export default MyBookings
