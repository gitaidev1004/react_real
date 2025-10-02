import React from 'react'
import TodoItem from './TodoItem'

export default function TodoList({ todos, onRemove, onToggle }){
  if(!todos.length) return <div className="small">할 일이 없습니다.</div>
  return (
    <div className="todo-list">
      {todos.map(t => (
        <TodoItem key={t.id} todo={t} onRemove={onRemove} onToggle={onToggle} />
      ))}
    </div>
  )
}
