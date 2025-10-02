import React from 'react'

export default function TodoItem({ todo, onRemove, onToggle }){
  const { id, text, done } = todo

  // onClick에 파라미터 전달하는 방법: 화살표 함수로 래핑
  const handleRemove = () => onRemove(id)
  const handleToggle = (e) => {
    // 이벤트 객체가 필요하면 e 사용 가능 (예: e.stopPropagation())
    onToggle(id)
  }

  return (
    <div className="todo-item" role="listitem">
      <div>
        <input type="checkbox" checked={done} onChange={handleToggle} aria-label={`완료 ${text}`} />
        <span style={{ marginLeft:8, textDecoration: done ? 'line-through' : 'none' }}>{text}</span>
      </div>
      <div>
        <button onClick={handleRemove} className="btn">삭제</button>
      </div>
    </div>
  )
}
