import React from 'react'
import UserPage from './pages/UserPage'
import ProductPage from './pages/ProductPage'
import { Header } from './common/ui/Header'

export default function App(){
  return (
    <div className="app">
      <Header />
      <main style={{display:'grid', gap:16}}>
        <div style={{display:'flex', gap:16}}>
          <div style={{flex:1}}><UserPage/></div>
          <div style={{flex:1}}><ProductPage/></div>
        </div>
      </main>
    </div>
  )
}
