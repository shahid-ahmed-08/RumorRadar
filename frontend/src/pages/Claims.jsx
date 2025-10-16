import React, { useEffect, useState } from 'react'
import ClaimCard from '../components/ClaimCard.jsx'
import { getClaims } from '../utils/api.js'

export default function Claims() {
  const [claims, setClaims] = useState([])

  useEffect(() => {
    getClaims().then(setClaims)
  }, [])

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
      {claims.map((claim) => (
        <ClaimCard key={claim._id || claim.id} claim={claim} />
      ))}
    </div>
  )
}
