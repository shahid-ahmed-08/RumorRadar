import React from 'react'
import StatusBadge from './StatusBadge.jsx'

export default function ClusterView({ clusters }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {clusters.map((c) => (
        <div key={c.clusterId} className="rounded border border-gray-800 bg-gray-900 p-4">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-gray-100 mr-2 truncate">{c.representativeText}</h3>
            <StatusBadge status={c.status} />
          </div>
          <div className="mt-2 text-xs text-gray-400">
            {c.sources?.length ? <div>Sources: {c.sources.join(', ')}</div> : <div>No sources</div>}
            {c.verifiedAt ? <div>Verified: {new Date(c.verifiedAt).toLocaleString()}</div> : <div>Not verified</div>}
          </div>
        </div>
      ))}
    </div>
  )
}
