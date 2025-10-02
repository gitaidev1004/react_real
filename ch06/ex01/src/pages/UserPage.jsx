import React from 'react'
import UserList from '../domains/user/components/UserList'
export default function UserPage(){
  return (
    <section id="users" className="card">
      <h3>Users (domain: user)</h3>
      <UserList />
    </section>
  )
}
