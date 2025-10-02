import React, { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'

export default function Products(){
  const [items, setItems] = useState([])
  const [searchParams, setSearchParams] = useSearchParams()
  const q = searchParams.get('q') || ''

  useEffect(()=>{
    fetch('/products.json').then(r=>r.json()).then(setItems)
  },[])

  const filtered = items.filter(p => p.title.toLowerCase().includes(q.toLowerCase()))
  return (
    <div className="card">
      <h3>Products</h3>
      <input placeholder="검색" value={q} onChange={e=> setSearchParams({ q: e.target.value })} />
      <ul>
        {filtered.map(p=> <li key={p.id}><Link to={`/products/${p.id}`}>{p.title}</Link></li>)}
      </ul>
    </div>
  )
}
