import React from 'react'
import UserCard from './UserCard'
import { useUsers } from '../hooks/useUsers'

export default function UserList(){
  const { users, loading } = useUsers()
  if(loading) return <div>Loading users...</div>
  return (
    <div style={{display:'grid', gap:10}}>
      {users.map(u=> <UserCard key={u.id} user={u} />)}
    </div>
  )
}
