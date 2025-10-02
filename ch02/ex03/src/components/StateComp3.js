import React, { useState } from 'react'

export default function StateComp3() {
  const [items, setItems] = useState([]);  
  const addItem = () => {
    setItems(prev => [...prev, `놀기 ${prev.length + 1}`])
  };
  return (
    <div className="section">
      <button onClick={addItem}>아이템 추가</button>
      <ul>
        {items.map((item, idx) => <li key={idx}>{item}</li>)}
      </ul>    
    </div>
  )
}