import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

function RumorItem({ item }) {
  const color = item.label === 'True' ? 'text-emerald-300' : item.label === 'False' ? 'text-rose-300' : 'text-amber-300'
  return (
    <motion.div layout initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
      className="rounded border border-gray-800 bg-gray-900 p-3">
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-200 truncate mr-2">{item.headline}</div>
        <div className={`text-xs ${color}`}>{item.label} • {item.confidence}%</div>
      </div>
      <div className="text-[11px] text-gray-500 mt-1">{item.timeAgo}</div>
    </motion.div>
  )
}

export default function RumorFeed() {
  const [items, setItems] = useState([
    { id: 1, headline: 'Evacuate Zone A immediately due to leak', label: 'True', confidence: 91, timeAgo: '2m ago' },
    { id: 2, headline: 'Drink bleach to cure infection', label: 'False', confidence: 97, timeAgo: '4m ago' },
    { id: 3, headline: 'Earth is flat confirmed', label: 'False', confidence: 95, timeAgo: '7m ago' },
  ])

  useEffect(() => {
    const t = setInterval(() => {
      setItems((prev) => {
        const id = Math.max(...prev.map(i => i.id)) + 1
        const dummy = { id, headline: 'New rumor sample ' + id, label: ['True','False','Unverified'][id % 3], confidence: 60 + (id % 40), timeAgo: 'just now' }
        const next = [dummy, ...prev.slice(0, 9)]
        return next
      })
    }, 5000)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="rounded-lg border border-gray-800 bg-gray-950 p-4 shadow-md h-[360px] overflow-auto">
      <div className="text-sm text-gray-300 mb-3">Rumor Feed</div>
      <div className="space-y-2">
        <AnimatePresence initial={false}>
          {items.map((it) => (
            <RumorItem key={it.id} item={it} />
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
