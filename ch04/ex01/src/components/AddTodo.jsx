import React, { useState } from 'react'

// 하위 컴포넌트: 입력과 제출 처리, 상위 onAdd 호출
export default function AddTodo({ onAdd }){
  const [text, setText] = useState('')

  // onChange 핸들러: 합성 이벤트의 event.target.value 사용
  const handleChange = (e) => {
    setText(e.target.value)
  }

  // onSubmit 핸들러: 폼 제출 기본 동작 막기
  const handleSubmit = (e) => {
    e.preventDefault() // 브라우저 기본 폼 제출을 막음
    onAdd(text)
    setText('')
  }

  return (
    <form onSubmit={handleSubmit} className="form-row" aria-label="add-todo-form">
      <input
        className="input"
        value={text}
        onChange={handleChange} // onChange 연결
        placeholder="할 일을 입력하고 Enter 또는 추가 버튼"
        aria-label="새 할 일 입력"
      />
      <button type="submit" className="btn" disabled={!text.trim()}>추가</button>
    </form>
  )
}
