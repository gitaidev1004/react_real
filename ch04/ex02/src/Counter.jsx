import React, { useState } from 'react'

export default function Counter(){
  const [count, setCount] = useState(0)
  return (
    <div className="counter card">
      <h2>Counter Example</h2>
      <p>현재 값: {count}</p>
      <div>
        <button onClick={() => setCount(count + 1)}>+1 증가</button>
        <button onClick={() => setCount(count - 1)}>-1 감소</button>
        <button onClick={() => setCount(0)}>초기화</button>
      </div>
    </div>
  )
}
