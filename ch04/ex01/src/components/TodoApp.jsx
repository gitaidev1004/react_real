import React, { useState, useCallback } from 'react'
import AddTodo from './AddTodo'
import TodoList from './TodoList'

// 부모 컴포넌트: 상태 보유 및 하위로 함수 전달
export default function TodoApp(){
  const [todos, setTodos] = useState([
    { id: 1, text: 'React 학습', done: false },
    { id: 2, text: '이벤트 처리 예제 만들기', done: false }
  ])

  // 추가 함수: 하위 컴포넌트에서 호출됨
  const addTodo = useCallback((text) => {
    if(!text || !text.trim()) return;
    setTodos((s) => [
      ...s,
      { id: Date.now(), text: text.trim(), done: false }
    ])
  }, [])

  // 삭제 함수: 하위 컴포넌트에서 호출됨
  const removeTodo = useCallback((id) => {
    setTodos((s) => s.filter(t => t.id !== id))
  }, [])

  // 완료 토글 함수 (파라미터 전달 예시)
  const toggleDone = useCallback((id) => {
    setTodos((s) => s.map(t => t.id === id ? { ...t, done: !t.done } : t))
  }, [])

  return (
    <div className="card">
      <AddTodo onAdd={addTodo} />
      <div className="small">총 항목: {todos.length}</div>
      <TodoList todos={todos} onRemove={removeTodo} onToggle={toggleDone} />
    </div>
  )
}
