import { useState } from 'react'
import '../App.css'

export default function Profile() {
  const [username, setUsername] = useState('magnuscarlsen')
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function fetchProfile(e) {
    e && e.preventDefault()
    setLoading(true)
    setError(null)
    setData(null)
    try {
      const res = await fetch(`https://lichess.org/api/user/${encodeURIComponent(username)}`)
      if (!res.ok) throw new Error(`Status ${res.status}`)
      const json = await res.json()
      setData(json)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="widget">
      <h2>Profile</h2>
      <form onSubmit={fetchProfile} className="row">
        <input value={username} onChange={e => setUsername(e.target.value)} placeholder="lichess username" />
        <button type="submit">Load</button>
      </form>

      {loading && <p>Loading...</p>}
      {error && <p className="error">Error: {error}</p>}

      {data && (
        <div className="profile-card">
          <div style={{display:'flex',gap:'1rem',alignItems:'center'}}>
            {data.profile?.avatar ? (
              <img src={data.profile.avatar} alt="avatar" style={{width:96,height:96,borderRadius:8}} />
            ) : (
              <div style={{width:96,height:96,background:'#eee',display:'flex',alignItems:'center',justifyContent:'center',borderRadius:8}}>No Image</div>
            )}
            <div>
              <h3>{data.username || data.id}</h3>
              {data.title && <div className="small">Title: {data.title}</div>}
              {data.profile?.bio && <p>{data.profile.bio}</p>}
            </div>
          </div>

          <div style={{marginTop:'.75rem'}}>
            <div><strong>Number of games:</strong> {data.count?.all ?? data.played ?? '—'}</div>
            <div style={{marginTop:'.25rem'}}>
              <strong>Ratings:</strong>
              <div className="row" style={{marginTop:'.25rem'}}>
                <div>Blitz: {data.perfs?.blitz?.rating ?? '—'}</div>
                <div>Rapid: {data.perfs?.rapid?.rating ?? '—'}</div>
                <div>Classical: {data.perfs?.classical?.rating ?? '—'}</div>
              </div>
            </div>
          </div>

          <pre className="raw">{JSON.stringify(data, null, 2)}</pre>
        </div>
      )}
    </div>
  )
}
