import React, {useEffect, useState} from 'react'
import bankApi from '../api/bankApi'

export default function AccountDetail({id, onClosed}){
  const [acc,setAcc] = useState(null)
  useEffect(()=>{
    bankApi.getAccountDetail(id).then(r=>setAcc(r))
  },[id])
  if(!acc) return <div>계좌 정보를 불러오는 중...</div>
  return (
    <div className='card'>
      <h3>계좌 상세</h3>
      <p>계좌번호: {acc.id}</p>
      <p>종류: {acc.type}</p>
      <p>잔액: {acc.balance?.toLocaleString?.()} {acc.currency}</p>
      <button className='btn ghost' onClick={async()=>{ await bankApi.closeAccount(acc.id); onClosed && onClosed(); alert('계좌 해지 완료') }}>계좌 해지</button>
    </div>
  )
}
