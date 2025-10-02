import React from 'react'
import { Link, useSearchParams } from 'react-router-dom'

const sample = [
  {id:1, title:'Lamp'},
  {id:2, title:'Mug'},
  {id:3, title:'Notebook'}
]

export default function Products(){
  const [searchParams, setSearchParams] = useSearchParams()
  const q = searchParams.get('q') || ''
  const filtered = sample.filter(p=> p.title.toLowerCase().includes(q.toLowerCase()))

  return (
    <div className="card">
      <h3>Products</h3>
      <div style={{marginBottom:8}}>
        <input placeholder="search" value={q} onChange={e=> setSearchParams({ q: e.target.value })} />
      </div>
      <ul>
        {filtered.map(p=>(
          <li key={p.id}>
            <Link to={`/products/${p.id}`}>{p.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
