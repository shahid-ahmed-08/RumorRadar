import React from 'react'

const colorByStatus = {
  True: 'bg-emerald-900 text-emerald-300 border-emerald-700',
  False: 'bg-rose-900 text-rose-300 border-rose-700',
  Mixed: 'bg-amber-900 text-amber-300 border-amber-700',
  Unverified: 'bg-gray-800 text-gray-300 border-gray-700',
}

export default function StatusBadge({ status = 'Unverified' }) {
  const cls = colorByStatus[status] || colorByStatus.Unverified
  return (
    <span className={`px-2 py-0.5 text-xs rounded border ${cls}`}>{status}</span>
  )
}
