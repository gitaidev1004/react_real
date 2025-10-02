import React, { useState } from 'react'

export default function StateComp2() {
  const [text, setText] = useState('');
  return (
    <div className="section">
      <h2>State의 변경과 갱신</h2>
      <div>
        <input type="text" 
          onChange={(e) => setText(e.target.value)} 
          placeholder="그래서 무슨 말이 하고 싶은데?" />
        <p>입력값: {text}</p>  
      </div>
    </div>
  )
}