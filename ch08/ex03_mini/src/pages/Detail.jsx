import React from 'react'
import { useParams } from 'react-router-dom'
import AccountDetail from '../components/AccountDetail'

export default function Detail(){ 
  const { id } = useParams()
  return (
    <div>
      <AccountDetail id={id} />
    </div>
  )
}
