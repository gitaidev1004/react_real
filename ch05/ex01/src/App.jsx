import React from 'react'
import FetchDemo from './components/FetchDemo'
import AxiosDemo from './components/AxiosDemo'

export default function App(){
  return (
    <div className="app-container">
      <h1>5.1 fetch / axios API 실습</h1>
      <div className="demo-section">
        <h2>① fetch API</h2>
        <FetchDemo />
      </div>
      <div className="demo-section">
        <h2>② axios API</h2>
        <AxiosDemo />
      </div>
    </div>
  )
}
