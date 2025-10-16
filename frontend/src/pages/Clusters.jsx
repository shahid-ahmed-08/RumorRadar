import React, { useEffect, useState } from 'react'
import ClusterView from '../components/ClusterView.jsx'
import { getClusters } from '../utils/api.js'

export default function Clusters() {
  const [clusters, setClusters] = useState([])
  useEffect(() => {
    getClusters().then(setClusters)
  }, [])
  return (
    <div className="p-6">
      <ClusterView clusters={clusters} />
    </div>
  )
}
