import React, {useEffect, useState} from 'react'
import { getWithFallback } from '../../shared/api/axios'

export default function ProductsList(){
  const [items,setItems]=useState([])
  useEffect(()=>{ getWithFallback('/products','products.json').then(setItems).catch(console.error) },[])
  return (<div><h2 className="title">Products</h2><div className="box">{items.length===0? <p>No products.</p>: <ul>{items.map(p=><li key={p.id}>{p.name} — ₩{p.price} — stock: {p.stock}</li>)}</ul>}</div></div>)
}
