import React, { Suspense, lazy } from 'react'
import { Routes, Route, Link } from 'react-router-dom'

const Home = lazy(() => import('./pages/Home'))
const Products = lazy(() => import('./pages/Products'))
const ProductDetail = lazy(() => import('./pages/ProductDetail'))

export default function App(){
  return (
    <div className="app">
      <header className="card" style={{marginBottom:12}}>
        <h2 style={{margin:0}}>ex02 - Build & Deploy Demo</h2>
        <nav style={{marginTop:8}} className="nav">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
        </nav>
      </header>

      <main>
        <Suspense fallback={<div>로딩...</div>}>
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/products" element={<Products/>} />
            <Route path="/products/:id" element={<ProductDetail/>} />
            <Route path="*" element={<div>404 - Not Found</div>} />
          </Routes>
        </Suspense>
      </main>
    </div>
  )
}
