import React, { useCallback } from 'react';
import ChildrenComp1 from './ChildrenComp1';

export default function ParentComp1() {
  //name, age, user, onClick, children
  const user = { id:1, name: "kim"}; //객체 정의
  const handleClick = useCallback(() => alert('버튼 클릭!'), []); //이벤트 정의  
  return (
    <div className="section">
        <h2>ParentComp1 - ChildrenComp1 </h2>
        <ChildrenComp1 
          name="park" 
          age="27" 
          user={user} 
          onClick={handleClick}
        >
        <strong>자식 컴포넌트에게</strong>
        </ChildrenComp1>  
    </div>
  )
}