import { useEffect, useState } from 'react'
import '../App.css'

export default function Leaderboard() {
  const [perf, setPerf] = useState('blitz')
  const [limit, setLimit] = useState(10)
  const [players, setPlayers] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    let mounted = true
    async function load() {
      setLoading(true)
      setError(null)
      try {
        // Try the API endpoint first (the public API uses the /api prefix)
        const candidates = [
          `https://lichess.org/api/player/top/${limit}?perf=${perf}`,
          `https://lichess.org/player/top/${limit}?perf=${perf}`,
          // alternate query form
          `https://lichess.org/player/top?perf=${perf}&nb=${limit}`,
        ]

        let json = null
        let lastErr = null
        for (const url of candidates) {
          try {
            const res = await fetch(url)
            if (!res.ok) throw new Error(`Status ${res.status} for ${url}`)
            json = await res.json()
            if (mounted) setPlayers(json)
            lastErr = null
            break
          } catch (err) {
            lastErr = err
            // try next candidate
          }
        }
        if (lastErr) throw lastErr
      } catch (err) {
        // Surface the error and the attempted URL(s)
        setError(err.message || String(err))
      } finally {
        setLoading(false)
      }
    }
    load()
    return () => { mounted = false }
  }, [perf, limit])

  return (
    <div className="widget">
      <h2>Leaderboard</h2>
      <div className="row">
        <label>Perf:
          <select value={perf} onChange={e => setPerf(e.target.value)}>
            <option value="blitz">blitz</option>
            <option value="rapid">rapid</option>
            <option value="bullet">bullet</option>
            <option value="classical">classical</option>
          </select>
        </label>
        <label>Limit:
          <input type="number" value={limit} onChange={e => setLimit(Number(e.target.value))} min={1} max={100} />
        </label>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="error">Error: {error}</p>}

      <ul className="leaderboard-list">
        {players && players.map((p, i) => {
          // API may return items in different shapes. Try to normalize.
          const id = p.id || p.username || p.name || i
          const username = p.username || p.name || p.user?.username || p.id
          const title = p.title || p.user?.title || ''
          // rating fields vary; some responses include a 'perfs' object or 'perf' wrapper
          const blitz = p.perf?.rating || p.perfs?.blitz?.rating || p.rating || '-'
          const rapid = p.perfs?.rapid?.rating || '-'

          return (
            <li key={id} className="leader">
              <span className="rank">#{i + 1}</span>
              <span className="name">{username}{title ? ` (${title})` : ''}</span>
              <span className="rating">Blitz: {blitz} / Rapid: {rapid}</span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
