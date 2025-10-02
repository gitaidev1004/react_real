import React from 'react'
export default function ProductCard({product}){
  return (
    <div className="card" style={{display:'flex', gap:12, alignItems:'center'}}>
      <div style={{width:96,height:64,background:'#f0f3ff',borderRadius:8}}/>
      <div>
        <div style={{fontWeight:600}}>{product.title}</div>
        <div style={{fontSize:13,color:'#666'}}>Price: ${product.price}</div>
      </div>
    </div>
  )
}
