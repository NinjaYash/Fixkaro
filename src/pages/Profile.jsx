import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useBookings } from '../contexts/BookingContext'

function Profile() {
  const { user, updateUser } = useAuth()
  const { bookings, loading } = useBookings()
  const navigate = useNavigate()

  const [isEditingPhone, setIsEditingPhone] = useState(false)
  const [editPhoneValue, setEditPhoneValue] = useState('')
  const [isSavingPhone, setIsSavingPhone] = useState(false)

  useEffect(() => {
    if (!user) {
      navigate('/login', { replace: true })
    }
  }, [user, navigate])

  if (!user) return null

  // Extract user details
  const fullName = user.user_metadata?.full_name || 'User'
  const email = user.email || ''
  const phone = user.phone || user.user_metadata?.phone || 'Not provided'

  const handleEditPhoneClick = () => {
    setEditPhoneValue(phone === 'Not provided' ? '' : phone)
    setIsEditingPhone(true)
  }

  const handleSavePhone = async () => {
    setIsSavingPhone(true)
    try {
      await updateUser({ data: { phone: editPhoneValue.trim() } })
      setIsEditingPhone(false)
    } catch (error) {
      console.error("Error updating phone:", error)
      alert("Failed to update phone number.")
    } finally {
      setIsSavingPhone(false)
    }
  }

  const handleCancelEditPhone = () => {
    setIsEditingPhone(false)
    setEditPhoneValue('')
  }
  
  // Find the most recent booking to extract an address if available
  const sortedBookings = [...bookings].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  const recentBookingWithAddress = sortedBookings.find(b => b.address && b.address.trim() !== '')
  const savedAddress = recentBookingWithAddress ? recentBookingWithAddress.address : 'No address saved yet'

  const formatDate = (dateStr) => {
    const d = new Date(dateStr + 'T00:00:00')
    return d.toLocaleDateString('en-IN', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })
  }

  const getStatusClass = (status) => {
    switch (status) {
      case 'Confirmed': return 'status-confirmed'
      case 'Cancelled': return 'status-cancelled'
      case 'Completed': return 'status-completed'
      default: return 'status-pending'
    }
  }

  return (
    <>
      <section className="page-hero" id="profile-hero">
        <div className="container">
          <h1>My Profile</h1>
          <p>Manage your account details and view your booking history.</p>
        </div>
      </section>

      <section className="section profile-page" id="profile-details-section">
        <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
          
          {/* User Details Card */}
          <div className="card" style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--gray-200)' }}>
              <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'var(--brand-gradient)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: 'bold' }}>
                {fullName.charAt(0).toUpperCase()}
              </div>
              <div>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--gray-900)', marginBottom: '0.25rem' }}>{fullName}</h2>
                <p style={{ color: 'var(--gray-500)', fontSize: '0.9rem' }}>Customer since {new Date(user.created_at).getFullYear()}</p>
              </div>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--gray-500)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Email</span>
                <span style={{ fontSize: '1.1rem', color: 'var(--gray-800)', fontWeight: '500' }}>{email}</span>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--gray-500)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Phone Number</span>
                {isEditingPhone ? (
                  <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.25rem' }}>
                    <input
                      type="tel"
                      value={editPhoneValue}
                      onChange={(e) => setEditPhoneValue(e.target.value)}
                      placeholder="e.g. 9876543210"
                      style={{ padding: '0.5rem', border: '1px solid var(--gray-300)', borderRadius: '0.375rem', fontSize: '1rem', flex: 1 }}
                      disabled={isSavingPhone}
                      autoFocus
                    />
                    <button onClick={handleSavePhone} disabled={isSavingPhone} className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>
                      {isSavingPhone ? 'Saving...' : 'Save'}
                    </button>
                    <button onClick={handleCancelEditPhone} disabled={isSavingPhone} className="btn btn-outline" style={{ padding: '0.5rem 1rem' }}>
                      Cancel
                    </button>
                  </div>
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '1.1rem', color: 'var(--gray-800)', fontWeight: '500' }}>{phone}</span>
                    <button onClick={handleEditPhoneClick} style={{ color: 'var(--green-600)', fontSize: '0.9rem', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      ✏️ Edit
                    </button>
                  </div>
                )}
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--gray-500)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Saved Address</span>
                <span style={{ fontSize: '1.1rem', color: 'var(--gray-800)', fontWeight: '500' }}>{savedAddress}</span>
              </div>
            </div>
          </div>

          {/* Past Bookings Section */}
          <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--gray-900)', marginBottom: '1rem' }}>Booking History</h2>
          
          {loading ? (
             <div style={{ textAlign: 'center', padding: '2rem 0' }}>
               <div className="success-loader-bar" style={{ width: '150px', margin: '0 auto', background: '#e5e7eb' }}></div>
               <p style={{ marginTop: '1rem', color: 'var(--gray-500)' }}>Loading history...</p>
             </div>
          ) : sortedBookings.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📭</div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--gray-800)' }}>No booking history found</h3>
              <p style={{ color: 'var(--gray-500)', marginBottom: '1.5rem' }}>You haven't made any bookings yet.</p>
              <Link to="/services" className="btn btn-primary">Book a Service</Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {sortedBookings.map((booking) => (
                <div key={booking.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.25rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ fontSize: '2rem', background: 'var(--green-50)', padding: '0.75rem', borderRadius: '0.75rem' }}>
                      {booking.serviceIcon}
                    </div>
                    <div>
                      <h3 style={{ fontWeight: '600', color: 'var(--gray-800)', fontSize: '1.1rem', marginBottom: '0.2rem' }}>{booking.serviceName}</h3>
                      <p style={{ fontSize: '0.85rem', color: 'var(--gray-500)' }}>
                        {formatDate(booking.date)} at {booking.time}
                      </p>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: '600', color: 'var(--gray-800)', fontSize: '1.1rem', marginBottom: '0.2rem' }}>
                      ₹{booking.servicePrice}
                    </div>
                    <span className={`bc-status ${getStatusClass(booking.status)}`} style={{ fontSize: '0.75rem', padding: '0.2rem 0.5rem' }}>
                      {booking.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
          
        </div>
      </section>
    </>
  )
}

export default Profile
