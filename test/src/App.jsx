import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom'
import LoginRegister from './screens/LoginRegister'
import Test from './screens/Test'
import Result from './screens/Result'

import './App.css'

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

function AppContent() {
  const location = useLocation()
  const hideNavbar = location.pathname === '/'

  return (
    <>
      {!hideNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<LoginRegister />} />
        <Route path="/test" element={<Test />} />
        <Route path="/result" element={<ResultWrapper />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </>
  )
}

function ResultWrapper() {
  const location = useLocation()
  const { username, original, corrected, answers } = location.state || {}
  return (
    <Result
      username={username}
      original={original}
      corrected={corrected}
      answers={answers}
    />
  )
}

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/test" className="nav-logo">Purple Zone</Link>
        {/* <ul className="nav-menu">
          <li><Link to="/dashboard" className="nav-link">Dashboard</Link></li>
          <li><Link to="/profile" className="nav-link">Profile</Link></li>
          <li><Link to="/settings" className="nav-link">Settings</Link></li>
          <li><Link to="/" className="nav-link logout">Logout</Link></li>
        </ul> */}
      </div>
    </nav>
  )
}

function Dashboard() {
  return <div className="page-container"><h1>Dashboard</h1></div>
}

function Profile() {
  return <div className="page-container"><h1>Profile</h1></div>
}

function Settings() {
  return <div className="page-container"><h1>Settings</h1></div>
}

export default App