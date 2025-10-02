import React from 'react'
import { Outlet, Link } from 'react-router-dom'

export default function DashboardLayout(){
  return (
    <div>
      <h2>대시보드</h2>
      <nav style={{marginBottom:12}}>
        <Link to="/dashboard">Overview</Link> | <Link to="/dashboard/settings">Settings</Link>
      </nav>
      <div className="card"><Outlet /></div>
    </div>
  )
}
