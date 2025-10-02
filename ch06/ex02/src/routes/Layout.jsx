import React from 'react'
import { Outlet, NavLink } from 'react-router-dom'
export default function Layout(){
  return (
    <div>
      <header className="card" style={{marginBottom:12}}>
        <h2 style={{margin:0}}>ex02 - Routing Demo</h2>
        <nav className="nav" style={{marginTop:8}}>
          <NavLink to="/home" className={({isActive})=> isActive ? 'active' : ''}>Home</NavLink>
          <NavLink to="/products" className={({isActive})=> isActive ? 'active' : ''}>Products</NavLink>
          <NavLink to="/dashboard" className={({isActive})=> isActive ? 'active' : ''}>Dashboard</NavLink>
          <NavLink to="/login" className={({isActive})=> isActive ? 'active' : ''}>Login</NavLink>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  )
}
