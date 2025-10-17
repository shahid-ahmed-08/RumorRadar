import React, { useState } from 'react'
import { motion } from 'framer-motion'

export default function VerificationForm({ onSubmit }) {
  const [text, setText] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!text.trim()) return
    onSubmit(text.trim())
    setText('')
  }

  return (
    <motion.form onSubmit={handleSubmit} className="rounded-lg border border-gray-800 bg-gray-900 p-4 shadow-md"
      initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
      <label className="block text-sm text-gray-300 mb-2">Enter a headline or claim</label>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full h-24 bg-gray-950 border border-gray-800 rounded p-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
        placeholder="e.g., Officials announce evacuation for Zone A"
      />
      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs text-gray-500">SatyaDoot — The AI Messenger of Truth</span>
        <button type="submit" className="bg-indigo-600 hover:bg-indigo-500 px-3 py-1.5 rounded text-sm">Verify</button>
      </div>
    </motion.form>
  )
}
