import { useEffect, useState } from 'react'
import '../App.css'

export default function Tournament() {
  const [tournaments, setTournaments] = useState([])
  const [raw, setRaw] = useState(null)
  const [showRaw, setShowRaw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    let mounted = true
    async function load() {
      setLoading(true)
      setError(null)
      try {
        const res2 = await fetch('https://lichess.org/api/tournament')
        if (res2.ok) {
          const json = await res2.json()
          if (!mounted) return
          setRaw(json)
          if (Array.isArray(json)) setTournaments(json)
          else if (json && typeof json === 'object') {
            const arr = Object.values(json)
            setTournaments(arr)
            setError(prev => prev ? prev : `Normalized tournament response from object to array (${arr.length} items)`)
          } else {
            setTournaments([])
            setError('Tournament endpoint returned unexpected data type')
          }
        } else {
          setTournaments([])
          setError('No tournament JSON available; endpoint may require auth or changed.')
        }
      } catch (err) {
        setError(err.message)
      } finally {
        if (mounted) setLoading(false)
      }
    }
    load()
    return () => { mounted = false }
  }, [])

  return (
    <div className="widget">
      <h2>Tournaments</h2>

      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <div>
          {loading && <span>Loading...</span>}
          {error && <span className="error">{error}</span>}
        </div>
        <div>
          <button onClick={() => setShowRaw(s => !s)}>{showRaw ? 'Hide raw' : 'Show raw'}</button>
        </div>
      </div>

      {tournaments.length === 0 && !loading && !error && (
        <p>No public tournaments available via this endpoint.</p>
      )}

      <ul className="tournament-list dark">
        {Array.isArray(tournaments) && tournaments.map((t, i) => (
          <li key={t.id || i} className="tournament-card">
            <div className="tournament-title">{t.name || t.fullName || `Tournament ${i + 1}`}</div>
            <div className="tournament-meta">Clock: {t.clock ? `${t.clock.limit}s + ${t.clock.increment}s` : '—'}</div>
            <div className="tournament-meta">Players: {t.nbPlayers ?? t.players ?? '—'}</div>
          </li>
        ))}
      </ul>

      {showRaw && (
        <div className="raw-panel">
          <h4>Raw response</h4>
          <pre className="raw">{JSON.stringify(raw, null, 2)}</pre>
        </div>
      )}
    </div>
  )
}
