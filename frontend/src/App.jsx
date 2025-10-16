import React, { useEffect, useState } from 'react'
import Dashboard from './pages/Dashboard.jsx'

export default function App() {
  const [dark, setDark] = useState(true)
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  return (
    <div className="min-h-screen">
      <header className="border-b border-gray-800 px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold">SatyaDoot — Crisis Misinformation Tracker</h1>
        <button className="text-sm text-gray-300 hover:text-white" onClick={() => setDark((d) => !d)}>
          Toggle Theme
        </button>
      </header>
      <Dashboard />
    </div>
  )
}
