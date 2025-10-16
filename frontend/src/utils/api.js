import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000'

export async function getClaims(status) {
  const url = status ? `${API_BASE}/api/claims?status=${encodeURIComponent(status)}` : `${API_BASE}/api/claims`
  const { data } = await axios.get(url)
  return data
}

export async function getClusters() {
  const { data } = await axios.get(`${API_BASE}/api/clusters`)
  return data
}

export async function verifyClusters(clusters) {
  const { data } = await axios.post(`${API_BASE}/api/verify`, { clusters })
  return data
}
