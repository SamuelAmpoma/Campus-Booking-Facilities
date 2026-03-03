import {useEffect, useState} from 'react'
import Link from 'next/link'

export default function Login() {
  const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8082'
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`${API}/users`)
      .then(r => r.json())
      .then(setUsers)
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  function login(u) {
    localStorage.setItem('user', JSON.stringify(u))
    alert('Logged in as ' + u.name)
    window.location.href = '/'
  }

  return (
    <main className="container">
      <header className="site-header">
        <h1 className="site-title">Login</h1>
        <nav>
          <Link className="nav-link" href="/">← Facilities</Link>
        </nav>
      </header>

      {loading ? (
        <div className="muted">Loading…</div>
      ) : (
        <ul className="card-list">
          {users.map(u => (
            <li key={u.id} className="card">
              <h2>{u.name}</h2>
              <div className="meta">{u.email} — {u.role}</div>
              <div className="actions">
                <button className="btn btn-primary" onClick={() => login(u)}>Use this account</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
