import React from 'react'

export default function TrendingSidebar({ topics = [] }) {
  const list = topics.length ? topics : [
    { tag: 'Evacuation', count: 12 },
    { tag: 'Health', count: 9 },
    { tag: 'Infrastructure', count: 7 },
    { tag: 'Weather', count: 6 },
    { tag: 'Supply', count: 5 },
  ]
  return (
    <div className="rounded-lg border border-gray-800 bg-gray-900 p-4 shadow-md">
      <div className="text-sm text-gray-300 mb-2">Trending Topics</div>
      <ul className="text-xs text-gray-300 space-y-1">
        {list.map((t, idx) => (
          <li key={idx} className="flex items-center justify-between">
            <span>🔥 {t.tag}</span>
            <span className="text-gray-400">{t.count}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
