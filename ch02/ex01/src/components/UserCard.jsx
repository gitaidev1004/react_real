//components/UserCard.jsx
import React from 'react'

function UserCard({ name, score}) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div className="user-info">
        <h3 style={{ margin:0, color: 'navy' }}>{name}</h3>
        <p style={{ color: 'red' }}>{score}</p>
      </div>
    </div>
  )
}

export default UserCard
