import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../utils/supabase'
import { useAuth } from '../contexts/AuthContext'

function Login() {
  const [isLogin, setIsLogin] = useState(true)
  
  // Form states
  const [identifier, setIdentifier] = useState('') // For login (Email or Phone)
  const [email, setEmail] = useState('') // For signup
  const [phone, setPhone] = useState('') // For signup
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [serviceCategory, setServiceCategory] = useState('')
  const [activeTab, setActiveTab] = useState('customer')
  
  // UI states
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [successMsg, setSuccessMsg] = useState(null)

  const navigate = useNavigate()
  const { user } = useAuth()

  useEffect(() => {
    if (user) {
      navigate('/')
    }
  }, [user, navigate])

  const handleAuth = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setSuccessMsg(null)

    try {
      if (isLogin) {
        // Log in
        const isEmail = identifier.includes('@')
        const credentials = isEmail 
          ? { email: identifier, password }
          : { phone: identifier, password }

        const { error } = await supabase.auth.signInWithPassword(credentials)
        if (error) throw error
        navigate('/') // Redirect on success
      } else {
        // Sign up
        const metadata = {
          full_name: name,
          phone_number: phone,
          user_type: activeTab,
        }
        
        if (activeTab === 'professional') {
          metadata.service_category = serviceCategory
        }

        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: metadata
          }
        })
        
        if (error) throw error
        
        if (data.session) {
          // Email confirmation is turned OFF, user is automatically logged in.
          // navigate('/') will happen via the useEffect listening to 'user' state, 
          // but we can also do it directly here.
          navigate('/')
        } else {
          setSuccessMsg("Success! Please check your email for the confirmation link.")
        }
      }
    } catch (error) {
      let errorMsg = error.message || "An error occurred during authentication."
      if (errorMsg === "Invalid login credentials" && isLogin) {
        errorMsg += " (Note: If you just signed up, you may need to confirm your email first, unless disabled in your Supabase Auth settings.)"
      }
      setError(errorMsg)
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleLogin = async () => {
    setError(null)
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin
        }
      })
      if (error) throw error
    } catch (error) {
      setError(error.message || "Google login failed.")
    }
  }

  return (
    <div className="login-page" id="login-page">
      <div className="login-container">
        <div className="login-card">
          <div className="login-header">
            <Link to="/">
              <img src="/logo.png" alt="Fixkaroo" />
            </Link>
            <h1>{isLogin ? 'Welcome Back' : 'Create Account'}</h1>
            <p>{isLogin ? 'Log in to your Fixkaroo account' : 'Join the Fixkaroo community today'}</p>
          </div>

          {/* Customer / Professional tabs */}
          <div className="login-tabs">
            <button
              className={`login-tab ${activeTab === 'customer' ? 'active' : ''}`}
              onClick={() => setActiveTab('customer')}
              id="tab-customer"
              type="button"
            >
              👤 Customer
            </button>
            <button
              className={`login-tab ${activeTab === 'professional' ? 'active' : ''}`}
              onClick={() => setActiveTab('professional')}
              id="tab-professional"
              type="button"
            >
              🔧 Professional
            </button>
          </div>

          {/* Messages */}
          {error && <div style={{ color: '#ef4444', backgroundColor: '#fef2f2', padding: '0.75rem', borderRadius: '0.5rem', marginBottom: '1rem', fontSize: '0.875rem', border: '1px solid #f87171' }}>{error}</div>}
          {successMsg && <div style={{ color: '#166534', backgroundColor: '#f0fdf4', padding: '0.75rem', borderRadius: '0.5rem', marginBottom: '1rem', fontSize: '0.875rem', border: '1px solid #86efac' }}>{successMsg}</div>}

          {/* Social Login */}
          <div className="social-login">
            <button 
              type="button" 
              className="social-btn" 
              id="google-login"
              onClick={handleGoogleLogin}
            >
              <svg width="18" height="18" viewBox="0 0 48 48">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
              </svg>
              Continue with Google
            </button>
          </div>

          <div className="divider">
            <span>or</span>
          </div>

          {/* Email form */}
          <form onSubmit={handleAuth}>
            {!isLogin && (
              <div className="form-group">
                <label htmlFor="login-name">Full Name</label>
                <input 
                  type="text" 
                  id="login-name" 
                  placeholder="Enter your full name" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required={!isLogin}
                />
              </div>
            )}

            {isLogin ? (
              <div className="form-group">
                <label htmlFor="login-identifier">Email or Phone</label>
                <input 
                  type="text" 
                  id="login-identifier" 
                  placeholder="Enter email or phone number" 
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  required 
                />
              </div>
            ) : (
              <>
                <div className="form-group">
                  <label htmlFor="signup-email">Email Address</label>
                  <input 
                    type="email" 
                    id="signup-email" 
                    placeholder="Enter email address" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required 
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="signup-phone">Phone Number</label>
                  <input 
                    type="tel" 
                    id="signup-phone" 
                    placeholder="Enter phone number" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required 
                  />
                </div>
              </>
            )}

            {!isLogin && activeTab === 'professional' && (
              <div className="form-group">
                <label htmlFor="login-service">Service Category</label>
                <select 
                  id="login-service"
                  value={serviceCategory}
                  onChange={(e) => setServiceCategory(e.target.value)}
                  required={!isLogin && activeTab === 'professional'}
                >
                  <option value="">Select your specialty</option>
                  <option value="plumbing">Plumbing</option>
                  <option value="electrical">Electrical</option>
                  <option value="cleaning">Cleaning</option>
                  <option value="ac-repair">AC Repair</option>
                  <option value="painting">Painting</option>
                  <option value="carpentry">Carpentry</option>
                  <option value="pest-control">Pest Control</option>
                  <option value="appliance-repair">Appliance Repair</option>
                </select>
              </div>
            )}

            <div className="form-group">
              <label htmlFor="login-password">{isLogin ? 'Password' : 'Create Password'}</label>
              <input 
                type="password" 
                id="login-password" 
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {isLogin && (
              <div style={{ textAlign: 'right', marginBottom: 'var(--space-4)' }}>
                <a href="#" style={{ fontSize: 'var(--font-size-sm)', color: 'var(--green-600)', fontWeight: 500 }}>
                  Forgot password?
                </a>
              </div>
            )}

            <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }} id="login-submit" disabled={loading}>
              {loading ? 'Processing...' : (isLogin ? 'Log In' : 'Create Account')}
            </button>
          </form>

          <div className="login-footer">
            {isLogin ? (
              <p>
                Don't have an account?{' '}
                <a href="#" onClick={(e) => { e.preventDefault(); setIsLogin(false); setError(null); }}>
                  Sign Up
                </a>
              </p>
            ) : (
              <p>
                Already have an account?{' '}
                <a href="#" onClick={(e) => { e.preventDefault(); setIsLogin(true); setError(null); }}>
                  Log In
                </a>
              </p>
            )
            }
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
