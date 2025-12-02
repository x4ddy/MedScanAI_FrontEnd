import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { ResultProvider } from './context/ResultContext'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import Camera from './pages/Camera'
import Results from './pages/Results'
import Search from "./pages/Search";


function App() {
  return (
    <AuthProvider>
      <ResultProvider>
        <Router>
          <div className="min-h-screen bg-gray-50">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/camera" element={<Camera />} />
              <Route path="/results" element={<Results />} />
              <Route path="/search" element={<Search />} />
            </Routes>
          </div>
        </Router>
      </ResultProvider>
    </AuthProvider>
  )
}

export default App
