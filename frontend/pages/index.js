import {useEffect, useState} from 'react'
import Link from 'next/link'

export default function Home() {
  const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8082'
  const [facilities, setFacilities] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`${API}/facilities`)
      .then(r => r.json())
      .then(data => setFacilities(data))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  return (
    <main className="container">
      <header className="site-header">
        <h1 className="site-title">Facilities</h1>
        <nav>
          <Link className="nav-link" href="/bookings">View bookings</Link>
          <Link className="nav-link" href="/login">Login</Link>
        </nav>
      </header>

      {loading ? (
        <div className="muted">Loading…</div>
      ) : (
        <ul className="card-list">
          {facilities.map(f => (
            <li key={f.id} className="card">
              <h2>{f.name}</h2>
              <div className="meta">{f.location} — capacity {f.capacity}</div>
              <div className="actions">
                <Link className="btn btn-ghost" href={`/facility/${f.id}`}>Open</Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
