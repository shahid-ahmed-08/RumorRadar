import React from 'react'

export default function AgentLog({ logs }) {
  return (
    <div className="rounded border border-gray-800 bg-gray-900 p-4 h-64 overflow-auto text-xs">
      <div className="text-gray-400 mb-2">Agent Reasoning Flow</div>
      <ul className="space-y-1">
        {logs.map((l, idx) => (
          <li key={idx} className="text-gray-300">
            {l}
          </li>
        ))}
      </ul>
    </div>
  )
}
