import React, {useEffect, useState} from 'react'
import { Link } from 'react-router-dom'
import bankApi from '../api/bankApi'
export default function AccountList({user, refreshKey}){
  const [accounts,setAccounts] = useState([])
  const [loading,setLoading] = useState(false)

  useEffect(()=>{
    let mounted = true
    setLoading(true)
    bankApi.getAccounts(localStorage.getItem('gt_token')).then(r=>{ if(mounted){ setAccounts(r); setLoading(false)} })
    return ()=> mounted=false
  },[user, refreshKey])

  return (
    <section className='card'>
      <h3>내 계좌</h3>
      {loading ? <div>로딩...</div> : (
        <ul className='account-list'>
          {accounts.map(a=>(
            <li key={a.id}>
              <Link to={`/account/${a.id}`}>
                <div><strong>{a.type}</strong> #{a.id}</div>
                <div>{a.balance?.toLocaleString?.()} {a.currency}</div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
