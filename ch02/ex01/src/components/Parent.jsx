//components/Parent.jsx
import React from 'react'
import UserCard from './UserCard'

function Parent() {
  //스크립트
  const user = {  //user 객체 선언
    id: 101,
    name: 'Kim',
    score: 42,
    meta: { level: 'gold', memberDate: '2025-09-19'}
  };

  return ( //템플릿
    <div>
      <UserCard 
        name={user.name} 
        score={user.score}>
      </UserCard>
    </div>
  )
}

export default Parent
