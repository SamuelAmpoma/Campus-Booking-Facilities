import {useEffect, useState} from 'react'
import {useRouter} from 'next/router'
import Link from 'next/link'

function addMinutes(date, minutes) {
  return new Date(date.getTime() + minutes * 60000)
}

function formatTime(d) {
  const hh = String(d.getHours()).padStart(2, '0')
  const mm = String(d.getMinutes()).padStart(2, '0')
  const ss = String(d.getSeconds()).padStart(2, '0')
  return `${hh}:${mm}:${ss}`
}

export default function FacilityPage() {
  const router = useRouter()
  const {id} = router.query
  const [facility, setFacility] = useState(null)
  const [date, setDate] = useState(() => new Date().toISOString().slice(0,10))
  const [slots, setSlots] = useState([])
  const [refreshing, setRefreshing] = useState(false)
  const [userId, setUserId] = useState(null)

  useEffect(() => {
    try {
      const u = JSON.parse(localStorage.getItem('user'))
      if (u && u.id) setUserId(u.id)
    } catch (e) {
      setUserId(null)
    }
  }, [])

  const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8082'

  useEffect(() => {
    if (!id) return
    fetch(`${API}/facilities/${id}`)
      .then(r => r.json())
      .then(setFacility)
      .catch(console.error)
  }, [id])

  async function loadSlots() {
    if (!id) return
    setRefreshing(true)
    const startHour = 8
    const endHour = 18
    const slotMinutes = 30
    const base = new Date(date + 'T00:00:00')
    const newSlots = []
    for (let h = startHour; h < endHour; h++) {
      for (let m=0; m<60; m+=slotMinutes) {
        const s = addMinutes(new Date(base.getTime()), h*60 + m)
        const e = addMinutes(s, slotMinutes)
        const startStr = formatTime(s)
        const endStr = formatTime(e)
        const params = new URLSearchParams({ facilityId: id, date, start: startStr, end: endStr })
        try {
          const res = await fetch(`http://localhost:8081/availability?${params.toString()}`)
          const js = await res.json()
          newSlots.push({start: startStr, end: endStr, available: js.available})
        } catch (err) {
          console.error(err)
          newSlots.push({start: startStr, end: endStr, available: false})
        }
      }
    }
    setSlots(newSlots)
    setRefreshing(false)
  }

  useEffect(() => { loadSlots() }, [id, date])

  async function bookSlot(slot) {
    const body = {
      facility: { id: Number(id) },
      user: { id: userId },
      date: date,
      startTime: slot.start,
      endTime: slot.end
    }
    try {
      const res = await fetch(`${API}/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      })
      if (res.ok) {
        const created = await res.json()
        alert('Booking confirmed: ' + created.id)
        loadSlots()
        router.push('/bookings')
      } else {
        const txt = await res.text()
        alert('Booking failed: ' + txt)
      }
    } catch (err) {
      console.error(err)
      alert('Booking error')
    }
  }

  return (
    <main className="container">
      <header className="site-header">
        <h1 className="site-title">{facility ? facility.name : 'Facility'}</h1>
        <nav>
          <Link className="nav-link" href="/">← Facilities</Link>
        </nav>
      </header>

      {facility ? (
        <section className="card">
          <div className="meta">{facility.location} — capacity {facility.capacity}</div>
          <div style={{marginTop:12,display:'flex',gap:12,alignItems:'center'}}>
            <label className="label">Date: <input className="date-input" type="date" value={date} onChange={e => setDate(e.target.value)} /></label>
            <button className="btn btn-primary" onClick={loadSlots} disabled={refreshing}>{refreshing ? 'Checking...' : 'Check availability'}</button>
          </div>

          <ul className="slots" style={{marginTop:12}}>
            {slots.map((s, i) => (
              <li key={i} className="slot">
                <div>
                  <strong>{s.start.slice(0,5)}–{s.end.slice(0,5)}</strong>
                  <div className="meta">{s.available ? <span className="available">Available</span> : <span className="booked">Booked</span>}</div>
                </div>
                <div className="actions">
                  {s.available && <button className="btn btn-primary" onClick={() => bookSlot(s)}>Book</button>}
                </div>
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <div className="muted">Loading facility…</div>
      )}
    </main>
  )
}
