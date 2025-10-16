import React, { useEffect, useState } from 'react'
import ClaimCard from '../components/ClaimCard.jsx'
import ClusterView from '../components/ClusterView.jsx'
import AgentLog from '../components/AgentLog.jsx'
import { getClaims, getClusters, verifyClusters } from '../utils/api.js'

export default function Dashboard() {
  const [claims, setClaims] = useState([])
  const [clusters, setClusters] = useState([])
  const [statusFilter, setStatusFilter] = useState('')
  const [logs, setLogs] = useState([])

  async function refresh() {
    setLogs((l) => ["Fetching claims and clusters...", ...l])
    const [c1, c2] = await Promise.all([
      getClaims(statusFilter),
      getClusters(),
    ])
    setClaims(c1)
    setClusters(c2)
  }

  useEffect(() => {
    refresh()
    const t = setInterval(refresh, 5000)
    return () => clearInterval(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter])

  async function handleVerify() {
    setLogs((l) => ["Requesting verification for clusters...", ...l])
    await verifyClusters(clusters.map((c) => ({ clusterId: c.clusterId, text: c.representativeText })))
    await refresh()
    setLogs((l) => ["Verification updated.", ...l])
  }

  return (
    <main className="p-6 grid grid-cols-1 lg:grid-cols-4 gap-6">
      <section className="lg:col-span-3 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-medium">Rumor Feed</h2>
          <div className="flex items-center gap-2">
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="bg-gray-900 border border-gray-700 rounded px-2 py-1 text-sm">
              <option value="">All</option>
              <option value="True">True</option>
              <option value="False">False</option>
              <option value="Mixed">Mixed</option>
              <option value="Unverified">Unverified</option>
            </select>
            <button onClick={handleVerify} className="text-sm bg-indigo-600 hover:bg-indigo-500 rounded px-3 py-1">Verify</button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {claims.map((claim) => (
            <ClaimCard key={claim._id || claim.id} claim={claim} />
          ))}
        </div>

        <div className="mt-8">
          <h2 className="text-lg font-medium mb-3">Clusters</h2>
          <ClusterView clusters={clusters} />
        </div>
      </section>

      <aside className="lg:col-span-1">
        <AgentLog logs={logs} />
      </aside>
    </main>
  )
}
