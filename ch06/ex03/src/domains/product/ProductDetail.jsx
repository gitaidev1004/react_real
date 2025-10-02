import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useCart } from '../../contexts/CartContext.jsx'

export default function ProductDetail(){
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const { addItem } = useCart()

  useEffect(()=> {
    fetch('/products.json').then(r=>r.json()).then(list => {
      const p = list.find(x=>String(x.id)===String(id))
      setProduct(p || null)
    })
  },[id])

  if(!product) return <div className="card">상품을 불러오는 중...</div>
  return (
    <div className="card">
      <h2>{product.title}</h2>
      <p>{product.desc}</p>
      <p style={{fontWeight:700}}>{product.price.toLocaleString()}원</p>
      <button className="btn" onClick={()=>addItem(product)}>장바구니 담기</button>
    </div>
  )
}
