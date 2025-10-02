import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

export default function ProductDetail(){
  const { id } = useParams()
  const [item, setItem] = useState(null)
  const navigate = useNavigate()

  useEffect(()=>{
    fetch('/products.json').then(r=>r.json()).then(list => {
      const p = list.find(x => String(x.id) === String(id))
      setItem(p || null)
    })
  },[id])

  if(!item) return <div className="card">상품을 불러오는 중...</div>

  return (
    <div className="card">
      <h3>{item.title}</h3>
      <p>{item.desc}</p>
      <p style={{fontWeight:700}}>{item.price.toLocaleString()}원</p>
      <div style={{marginTop:8}}>
        <button onClick={()=> navigate(-1)}>뒤로</button>
      </div>
    </div>
  )
}
