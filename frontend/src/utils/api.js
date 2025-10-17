import axios from 'axios'

const ML_BASE = import.meta.env.VITE_ML_BASE || 'http://localhost:8000'

export async function mlDetect(texts) {
  const { data } = await axios.post(`${ML_BASE}/ml/detect`, { texts })
  return data.claims
}

export async function mlCluster(claims) {
  const { data } = await axios.post(`${ML_BASE}/ml/cluster`, { claims })
  return data.clusters
}

export async function mlVerify(clusters) {
  const { data } = await axios.post(`${ML_BASE}/ml/verify`, { clusters })
  return data.results
}
