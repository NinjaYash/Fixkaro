import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const dropdownRef = useRef(null)
  const dropdownTimer = useRef(null)

  const handleLogout = async () => {
    setDropdownOpen(false)
    await signOut()
    navigate('/')
    closeMenu()
  }

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  const handleDropdownEnter = () => {
    clearTimeout(dropdownTimer.current)
    setDropdownOpen(true)
  }

  const handleDropdownLeave = () => {
    dropdownTimer.current = setTimeout(() => {
      setDropdownOpen(false)
    }, 200)
  }

  const firstName = user?.user_metadata?.full_name?.split(' ')[0] || 'User'

  return (
    <>
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container header-inner">
          <Link to="/" className="header-logo" onClick={closeMenu}>
            <img src="/logo.png" alt="Fixkaroo" />
          </Link>

          <nav className="nav-links">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/services">Services</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </nav>

          <div className="header-actions">
            {user ? (
              <div
                className="user-menu-wrapper"
                ref={dropdownRef}
                onMouseEnter={handleDropdownEnter}
                onMouseLeave={handleDropdownLeave}
              >
                <button
                  className="user-menu-trigger"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  id="user-menu-btn"
                >
                  <div className="user-avatar-sm">
                    {firstName.charAt(0).toUpperCase()}
                  </div>
                  <span className="user-greeting">Hi, {firstName}</span>
                  <svg
                    className={`dropdown-chevron ${dropdownOpen ? 'rotated' : ''}`}
                    width="14" height="14" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                  >
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </button>

                <div className={`user-dropdown ${dropdownOpen ? 'open' : ''}`}>
                  <div className="dropdown-header">
                    <div className="dropdown-avatar">
                      {firstName.charAt(0).toUpperCase()}
                    </div>
                    <div className="dropdown-user-info">
                      <span className="dropdown-name">{user.user_metadata?.full_name || 'User'}</span>
                      <span className="dropdown-email">{user.email}</span>
                    </div>
                  </div>
                  <div className="dropdown-divider"></div>
                  <Link to="/my-bookings" className="dropdown-item" onClick={() => setDropdownOpen(false)}>
                    <span className="dropdown-item-icon">📋</span>
                    My Bookings
                  </Link>
                  <Link to="/contact" className="dropdown-item" onClick={() => setDropdownOpen(false)}>
                    <span className="dropdown-item-icon">💬</span>
                    Feedback
                  </Link>
                  <Link to="/profile" className="dropdown-item" onClick={() => setDropdownOpen(false)}>
                    <span className="dropdown-item-icon">📍</span>
                    Saved Address
                  </Link>
                  <Link to="/profile" className="dropdown-item" onClick={() => setDropdownOpen(false)}>
                    <span className="dropdown-item-icon">👤</span>
                    My Profile
                  </Link>
                  <div className="dropdown-divider"></div>
                  <button className="dropdown-item dropdown-logout" onClick={handleLogout}>
                    <span className="dropdown-item-icon">🚪</span>
                    Log Out
                  </button>
                </div>
              </div>
            ) : (
              <>
                <Link to="/login" className="btn btn-outline btn-sm">Log In</Link>
                <Link to="/login" className="btn btn-primary btn-sm">Sign Up</Link>
              </>
            )}
          </div>

          <button
            className={`hamburger ${menuOpen ? 'active' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            id="mobile-menu-toggle"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      <div
        className={`mobile-overlay ${menuOpen ? 'visible' : ''}`}
        style={{ display: menuOpen ? 'block' : 'none' }}
        onClick={closeMenu}
      />

      {/* Mobile nav */}
      <nav className={`mobile-nav ${menuOpen ? 'open' : ''}`}>
        <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
        <NavLink to="/services" onClick={closeMenu}>Services</NavLink>
        <NavLink to="/about" onClick={closeMenu}>About</NavLink>
        <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>
        <div className="mobile-nav-actions">
          {user ? (
            <>
              <div className="mobile-user-info">
                <div className="mobile-user-avatar">{firstName.charAt(0).toUpperCase()}</div>
                <span>Hi, {firstName}</span>
              </div>
              <Link to="/my-bookings" className="mobile-dropdown-link" onClick={closeMenu}>
                📋 My Bookings
              </Link>
              <Link to="/contact" className="mobile-dropdown-link" onClick={closeMenu}>
                💬 Feedback
              </Link>
              <Link to="/profile" className="mobile-dropdown-link" onClick={closeMenu}>
                📍 Saved Address
              </Link>
              <Link to="/profile" className="mobile-dropdown-link" onClick={closeMenu}>
                👤 My Profile
              </Link>
              <button onClick={handleLogout} className="btn btn-outline" style={{width: '100%'}}>Log Out</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline" onClick={closeMenu}>Log In</Link>
              <Link to="/login" className="btn btn-primary" onClick={closeMenu}>Sign Up</Link>
            </>
          )}
        </div>
      </nav>
    </>
  )
}

export default Header
