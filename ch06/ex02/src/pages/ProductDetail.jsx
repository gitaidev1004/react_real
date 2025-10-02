import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
const data = {
  1:{title:'Lamp', price:49.99},
  2:{title:'Mug', price:12.5},
  3:{title:'Notebook', price:7.9}
}
export default function ProductDetail(){
  const { id } = useParams()
  const navigate = useNavigate()
  const product = data[id]
  if(!product) return <div className="card">상품을 찾을 수 없습니다.</div>
  return (
    <div className="card">
      <h3>{product.title}</h3>
      <p>Price: ${product.price}</p>
      <button onClick={()=> navigate(-1)}>Go Back</button>
    </div>
  )
}
