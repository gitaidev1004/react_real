import React from 'react'
import { Outlet, Link } from 'react-router-dom'
export default function Dashboard(){
  return (
    <div className="card">
      <h3>Dashboard (protected)</h3>
      <nav style={{marginBottom:8}}>
        <Link to="/dashboard">Overview</Link>{" | "}
        <Link to="/dashboard/reports">Reports</Link>
      </nav>
      <Outlet />
    </div>
  )
}
