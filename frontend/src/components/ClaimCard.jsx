import React from 'react'
import StatusBadge from './StatusBadge.jsx'

export default function ClaimCard({ claim }) {
  return (
    <div className="rounded border border-gray-800 bg-gray-900 p-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-200 mr-2">{claim.text}</p>
        <StatusBadge status={claim.status} />
      </div>
      <div className="mt-2 text-xs text-gray-400 flex items-center justify-between">
        <span>{new Date(claim.timestamp).toLocaleString()}</span>
        {claim.sources?.length ? (
          <span className="truncate max-w-[50%]">Sources: {claim.sources.join(', ')}</span>
        ) : null}
      </div>
    </div>
  )
}
