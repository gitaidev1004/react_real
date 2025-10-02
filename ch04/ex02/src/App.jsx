import React from 'react'
import Counter from './Counter'
import PostViewer from './PostViewer'

export default function App(){
  return (
    <div className="app-container">
      <h1>Ex02: useState & useEffect Demo</h1>
      <Counter />
      <hr />
      <PostViewer />
    </div>
  )
}
