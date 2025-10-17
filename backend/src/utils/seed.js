import fs from 'fs'
import path from 'path'
import axios from 'axios'
import dotenv from 'dotenv'

dotenv.config()

const API_BASE = process.env.API_BASE || 'http://localhost:4000'
const ML_BASE = process.env.ML_SERVICE_URL || 'http://localhost:8000'

async function main() {
  const samplePath = path.resolve(process.cwd(), '../../ml-service/sample_data.json')
  const raw = fs.readFileSync(samplePath, 'utf-8')
  const { texts } = JSON.parse(raw)

  console.log('Detecting claims...')
  const detectRes = await axios.post(`${ML_BASE}/ml/detect`, { texts })
  const claims = detectRes.data.claims || []
  console.log(`Detected ${claims.length} claims`)

  console.log('Clustering claims...')
  const clusterRes = await axios.post(`${ML_BASE}/ml/cluster`, { claims })
  const clusters = clusterRes.data.clusters || []
  console.log(`Formed ${clusters.length} clusters`)

  console.log('Persisting clusters to backend...')
  await axios.post(`${API_BASE}/api/clusters`, { clusters: clusters.map(c => ({
    clusterId: c.clusterId,
    representativeText: c.representativeText,
    status: c.status,
    sources: c.sources,
  })) })

  console.log('Persisting claims to backend...')
  for (const cl of clusters) {
    for (const claim of cl.claims || []) {
      await axios.post(`${API_BASE}/api/claims`, {
        text: claim.text,
        timestamp: claim.timestamp,
        clusterId: cl.clusterId,
        status: claim.status,
        sources: claim.sources || []
      })
    }
  }

  console.log('Seeding complete.')
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})


