import React from 'react'
import { motion } from 'framer-motion'

export default function ExplanationPanel({ reasons = [], topSource }) {
  if (!reasons.length && !topSource) return null
  return (
    <motion.div className="rounded-lg border border-gray-800 bg-gray-900 p-4 shadow-md"
      initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
      <div className="text-sm text-gray-300 mb-2">Why this result?</div>
      <ul className="list-disc list-inside text-xs text-gray-400 space-y-1">
        {reasons.map((r, i) => <li key={i}>{r}</li>)}
      </ul>
      {topSource && (
        <div className="mt-3 text-xs"><span className="text-gray-400">Top Source Used:</span> <span className="text-gray-200 font-medium">{topSource}</span></div>
      )}
    </motion.div>
  )
}
