import React, { useEffect, useState } from 'react'
import ProductCard from './ProductCard.jsx'

export default function ProductList(){
  const [products, setProducts] = useState([])
  useEffect(()=> {
    fetch('/products.json').then(r=>r.json()).then(setProducts).catch(()=>setProducts([]))
  },[])
  return (
    <div className="product-grid">
      {products.map(p=> <ProductCard key={p.id} product={p} />)}
    </div>
  )
}
