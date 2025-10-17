import React, { useState } from 'react'
import { motion } from 'framer-motion'
import VerificationForm from '../components/VerificationForm.jsx'
import ResultCard from '../components/ResultCard.jsx'
import ExplanationPanel from '../components/ExplanationPanel.jsx'
import SourceMeter from '../components/SourceMeter.jsx'
import RumorFeed from '../components/RumorFeed.jsx'
import TrendingSidebar from '../components/TrendingSidebar.jsx'
import ReportModal from '../components/ReportModal.jsx'

export default function Dashboard() {
  const [result, setResult] = useState(null)
  const [explanations, setExplanations] = useState([])
  const [reliability, setReliability] = useState(80)
  const [reportOpen, setReportOpen] = useState(false)

  function fakePredict(text) {
    const labels = ['True', 'False', 'Unverified']
    const label = labels[(text.length + text.charCodeAt(0)) % 3]
    const confidence = 70 + ((text.length * 7) % 30)
    const checkedAt = new Date().toLocaleTimeString()
    setResult({ headline: text, label, confidence, checkedAt })
    setExplanations([
      'Matched against recent authoritative reports.',
      'Cross-checked phrasing with known rumor patterns.',
    ])
    setReliability(65 + (text.length % 30))
  }

  return (
    <main className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      <section className="space-y-4">
        <VerificationForm onSubmit={fakePredict} />
        <ResultCard result={result} />
        <ExplanationPanel reasons={explanations} topSource={result ? (result.label === 'True' ? 'PIB' : result.label === 'False' ? 'Reuters' : 'WHO') : undefined} />
        <SourceMeter score={reliability} />
      </section>
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <motion.h2 className="text-lg font-medium" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>Live Insights</motion.h2>
          <button className="text-sm bg-indigo-600 hover:bg-indigo-500 px-3 py-1.5 rounded" onClick={() => setReportOpen(true)}>Report a Rumor</button>
        </div>
        <RumorFeed />
        <TrendingSidebar />
      </section>
      <ReportModal open={reportOpen} onClose={() => setReportOpen(false)} />
    </main>
  )
}
