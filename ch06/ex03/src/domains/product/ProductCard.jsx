import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../../contexts/CartContext.jsx'

export default function ProductCard({ product }){
  const { addItem } = useCart()
  return (
    <article className="product-card card">
      <h3>{product.title}</h3>
      <p className="small">{product.desc}</p>
      <p style={{fontWeight:700}}>{product.price.toLocaleString()}원</p>
      <div style={{display:'flex',gap:8,marginTop:8}}>
        <Link to={`/products/${product.id}`}><button className="btn">상세</button></Link>
        <button className="btn" onClick={()=>addItem(product)}>장바구니 담기</button>
      </div>
    </article>
  )
}
