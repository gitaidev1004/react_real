import React from 'react'
import ChildrenComp2 from './ChildrenComp2'

export default function ParentComp2() {
  return (
    <div className="section">
      <h2>ParentComp2</h2>
      <ChildrenComp2 name="Lee" age={27} />
    </div>
  )
}