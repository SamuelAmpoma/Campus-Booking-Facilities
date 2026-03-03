import '../styles/globals.css'
import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'

// ─── Auth Context ────────────────────────────────────────────────
const AuthContext = createContext(null)

export function useAuth() {
  return useContext(AuthContext)
}

// ─── Toast Context ───────────────────────────────────────────────
const ToastContext = createContext(null)

export function useToast() {
  return useContext(ToastContext)
}

// ─── API helper ──────────────────────────────────────────────────
export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8081'

export default function MyApp({ Component, pageProps }) {
  const router = useRouter()
  const [user, setUser] = useState(null)
  const [toasts, setToasts] = useState([])

  // Load user from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('campus_user')
      if (stored) setUser(JSON.parse(stored))
    } catch { }
  }, [])

  const login = useCallback((u) => {
    setUser(u)
    localStorage.setItem('campus_user', JSON.stringify(u))
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    localStorage.removeItem('campus_user')
    router.push('/login')
  }, [router])

  // Toast system
  const addToast = useCallback((message, type = 'info') => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, 4000)
  }, [])

  const currentPath = router.pathname

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      <ToastContext.Provider value={addToast}>
        <div className="app-layout">
          {/* ─── Navbar ──────────────────────────────────── */}
          <nav className="navbar">
            <Link href="/" className="navbar-brand" style={{ textDecoration: 'none' }}>
              <span className="brand-icon">🏛</span>
              CampusBook
            </Link>

            <div className="navbar-links">
              <Link href="/" className={`nav-link ${currentPath === '/' ? 'active' : ''}`}>
                📋 Facilities
              </Link>
              <Link href="/bookings" className={`nav-link ${currentPath === '/bookings' ? 'active' : ''}`}>
                📅 My Bookings
              </Link>

              {user ? (
                <div className="nav-user">
                  <div className="nav-user-avatar">
                    {user.name ? user.name.charAt(0).toUpperCase() : '?'}
                  </div>
                  <span className="nav-user-name">{user.name}</span>
                  <span className="nav-user-role">{user.role}</span>
                  <button className="btn btn-logout" onClick={logout}>
                    Logout
                  </button>
                </div>
              ) : (
                <Link href="/login" className={`nav-link ${currentPath === '/login' ? 'active' : ''}`}>
                  🔐 Login
                </Link>
              )}
            </div>
          </nav>

          {/* ─── Page Content ─────────────────────────────── */}
          <main className="main-content">
            <Component {...pageProps} />
          </main>

          {/* ─── Toast Notifications ─────────────────────── */}
          <div className="toast-container">
            {toasts.map(t => (
              <div key={t.id} className={`toast toast-${t.type}`}>
                {t.type === 'success' && '✅ '}
                {t.type === 'error' && '❌ '}
                {t.type === 'info' && 'ℹ️ '}
                {t.message}
              </div>
            ))}
          </div>
        </div>
      </ToastContext.Provider>
    </AuthContext.Provider>
  )
}
