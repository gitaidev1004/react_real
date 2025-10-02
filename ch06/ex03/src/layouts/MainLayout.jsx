import React from 'react'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'

export default function MainLayout({ children }){
  return (
    <div className="app">
      <Header />
      <main style={{marginTop:16}}>{children}</main>
      <Footer />
    </div>
  )
}
