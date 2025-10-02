import React from 'react'
export default function UserCard({user}){
  return (
    <div style={{display:'flex', gap:12, alignItems:'center'}} className="card">
      <div style={{width:56,height:56,borderRadius:8,background:'#eef'}}/>
      <div>
        <div style={{fontWeight:600}}>{user.name}</div>
        <div style={{fontSize:13,color:'#666'}}>{user.email}</div>
      </div>
    </div>
  )
}
