import React from 'react'
import { useCart } from '../contexts/CartContext.jsx'

export default function Cart(){
  const { items, removeItem, clear } = useCart()
  const total = items.reduce((s,i)=>s + (i.price*(i.qty||1)),0)
  return (
    <div>
      <h2>장바구니</h2>
      {items.length===0 ? <p>비어있습니다.</p> : (
        <div>
          {items.map(it => (
            <div key={it.id} className="card" style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
              <div>
                <div style={{fontWeight:700}}>{it.title || it.name}</div>
                <div className="small">{(it.price).toLocaleString()}원 x {it.qty||1}</div>
              </div>
              <div>
                <button className="btn" onClick={()=>removeItem(it.id)}>삭제</button>
              </div>
            </div>
          ))}
          <div style={{marginTop:12,fontWeight:700}}>총합: {total.toLocaleString()}원</div>
          <div style={{marginTop:8}}><button className="btn" onClick={()=>clear()}>비우기</button></div>
        </div>
      )}
    </div>
  )
}
