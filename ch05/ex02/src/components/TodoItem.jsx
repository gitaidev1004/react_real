import React from 'react';

function TodoItem({ todo, toggleTodo, deleteTodo }) {
  return (
    <li className={`todo-item ${todo.completed ? 'done' : ''}`}>
      <span onClick={() => toggleTodo(todo.id)} role="button" tabIndex={0}
        onKeyDown={(e) => { if(e.key === 'Enter' || e.key === ' ') toggleTodo(todo.id); }}>
        {todo.text}
      </span>
      <button onClick={() => deleteTodo(todo.id)}>삭제</button>
    </li>
  );
}

export default TodoItem;
