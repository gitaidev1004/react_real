import React from 'react'
import TodoApp from './components/TodoApp'

export default function App(){
  return (
    <div className="app">
      <header>
        <h1>ex01 - 이벤트 처리 실습 (Todo)</h1>
        <p>onChange, onClick, onSubmit, 그리고 상위→하위 함수 전달 예제입니다.</p>
      </header>
      <main>
        <TodoApp />
      </main>
    </div>
  )
}
