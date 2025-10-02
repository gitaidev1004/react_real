import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import AccountDetail from '../components/AccountDetail'

export default function Detail(){ 
  const { id } = useParams()
  const nav = useNavigate()
  return (
    <div>
      <button className='btn ghost' onClick={()=>nav(-1)}>뒤로</button>
      <AccountDetail id={id} onClosed={()=>nav('/')}/>
    </div>
  )
}
