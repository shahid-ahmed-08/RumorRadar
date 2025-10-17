import React from 'react'
import { motion } from 'framer-motion'

export default function SourceMeter({ score = 0 }) {
  const width = Math.max(0, Math.min(100, Math.round(score)))
  return (
    <div className="rounded-lg border border-gray-800 bg-gray-900 p-4 shadow-md">
      <div className="text-sm text-gray-300 mb-2">Reliability</div>
      <div className="w-full h-2 bg-gray-800 rounded overflow-hidden">
        <motion.div className="h-2 bg-indigo-500" initial={{ width: 0 }} animate={{ width: `${width}%` }} transition={{ type: 'spring', stiffness: 120, damping: 20 }} />
      </div>
      <div className="mt-2 text-xs text-gray-400">{width}% — based on source credibility</div>
    </div>
  )
}
