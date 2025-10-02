import React from 'react'
export function Header(){
  return (
    <header className="card">
      <h2 style={{margin:0}}>ex01 — Domain-Centered Example</h2>
      <nav style={{marginTop:8}}>
        <a href="#users">Users</a>
        <a href="#products">Products</a>
      </nav>
    </header>
  )
}
