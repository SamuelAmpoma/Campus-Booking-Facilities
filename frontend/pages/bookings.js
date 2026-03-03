import {useEffect, useState} from 'react'
import Link from 'next/link'

export default function Bookings() {
  const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8082'
  const [bookings, setBookings] = useState([])

  useEffect(() => {
    fetch(`${API}/bookings`)
      .then(r => r.json())
      .then(setBookings)
      .catch(console.error)
  }, [])

  return (
    <main className="container">
      <header className="site-header">
        <h1 className="site-title">Bookings</h1>
        <nav>
          <Link className="nav-link" href="/">← Facilities</Link>
        </nav>
      </header>

      <ul className="card-list">
        {bookings.map(b => (
          <li key={b.id} className="card">
            <h2 className="page-title">{b.facility?.name ?? 'Facility #' + (b.facility?.id || '')}</h2>
            <div className="meta">{b.date} {b.startTime.slice(0,5)}–{b.endTime.slice(0,5)}</div>
            <div className="muted">Status: <em>{b.status}</em></div>
          </li>
        ))}
      </ul>
    </main>
  )
}
