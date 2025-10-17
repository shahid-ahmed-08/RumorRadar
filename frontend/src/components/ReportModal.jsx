import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function ReportModal({ open, onClose }) {
  const [text, setText] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!text.trim()) return
    console.log('User reported rumor:', text.trim())
    setText('')
    onClose()
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-50 flex items-center justify-center"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-black/60" onClick={onClose} />
          <motion.div className="relative w-full max-w-md rounded-lg border border-gray-800 bg-gray-900 p-4 shadow-xl"
            initial={{ scale: 0.95, y: 10 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 10 }}>
            <div className="text-sm text-gray-200 mb-2">Report a Rumor</div>
            <form onSubmit={handleSubmit}>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="w-full h-28 bg-gray-950 border border-gray-800 rounded p-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
                placeholder="Paste rumor text here"
              />
              <div className="mt-3 flex items-center justify-end gap-2">
                <button type="button" className="text-sm text-gray-300 hover:text-white" onClick={onClose}>Cancel</button>
                <button type="submit" className="bg-indigo-600 hover:bg-indigo-500 px-3 py-1.5 rounded text-sm">Submit</button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
