import React from 'react'
import { motion } from 'framer-motion'

const badge = {
  True: 'bg-emerald-900 text-emerald-300 border-emerald-700',
  False: 'bg-rose-900 text-rose-300 border-rose-700',
  Unverified: 'bg-amber-900 text-amber-300 border-amber-700'
}

export default function ResultCard({ result }) {
  if (!result) return null
  const cls = badge[result.label] || badge.Unverified
  return (
    <motion.div className="rounded-lg border border-gray-800 bg-gray-900 p-4 shadow-md"
      initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
      <div className="flex items-center justify-between">
        <div>
          <div className={`inline-block text-xs px-2 py-0.5 rounded border ${cls}`}>{result.label}</div>
          <div className="mt-2 text-sm text-gray-200">{result.headline}</div>
        </div>
        <div className="text-right text-xs text-gray-400">
          <div>Confidence: {Math.round(result.confidence)}%</div>
          <div>{result.checkedAt}</div>
        </div>
      </div>
    </motion.div>
  )
}
