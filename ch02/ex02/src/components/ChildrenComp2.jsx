import React, { useEffect } from 'react'

export default React.memo(function ChildrenComp2( {name='아무개', age=0}) {
  useEffect(() => {
    console.log(`props 변경 감지: ${name}, ${age}`)
  }, [name, age])
    
  return (
    <div>
      <p>이름: {name}</p>
      <p>이름: {age}</p>
    </div>
  )
});