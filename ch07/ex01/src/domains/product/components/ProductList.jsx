import React from 'react'
import ProductCard from './ProductCard'
import { useProducts } from '../hooks/useProducts'

export default function ProductList(){
  const { products, loading } = useProducts()
  if(loading) return <div>Loading products...</div>
  return (
    <div style={{display:'grid', gap:10}}>
      {products.map(p=> <ProductCard key={p.id} product={p} />)}
    </div>
  )
}
