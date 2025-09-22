import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'
import Profile from './components/Profile'
import Leaderboard from './components/Leaderboard'
import Tournament from './components/Tournament'

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <nav className="top-nav">
          <h1>Lichess Explorer</h1>
          <div className="nav-links">
            <Link to="/profile">Profile</Link>
            <Link to="/leaderboard">Leaderboard</Link>
            <Link to="/tournament">Tournament</Link>
          </div>
        </nav>

        <main className="main-view">
          <Routes>
            <Route path="/" element={<Profile />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/tournament" element={<Tournament />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
