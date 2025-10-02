import React from 'react'

export default function ChildrenComp1({ name, age, user, onClick, children}) {
  return (
    <div>
        <ul>
            <li>이름: {name}</li>
            <li>나이: {age}</li>
            <li>유저 객체: {user.name}</li>
        </ul>
        <button onClick={onClick}>클릭</button>
        <div>{children}</div>
    </div>
  )
}