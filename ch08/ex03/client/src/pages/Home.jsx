import React, {useState} from 'react'
import AccountList from '../components/AccountList'
import bankApi from '../api/bankApi'
import ChatBox from '../components/ChatBox'

export default function Home({user}){
  const [msg, setMsg] = useState('')
  const [newType, setNewType] = useState('checking')
  const [refresh,setRefresh] = useState(0)

  const addAccount = async ()=>{
    if(!user){ setMsg('로그인 후 이용하세요'); return }
    const a = await bankApi.addAccount(user.id, newType)
    setMsg('계좌 생성됨: '+a.id)
    setTimeout(()=>setRefresh(r=>r+1),300)
  }

  const testLoan = async ()=>{
    if(!user){ setMsg('로그인 후 이용하세요'); return }
    const r = await bankApi.loanEligibilityTest(user.id)
    setMsg(`대출 가능 여부: ${r.eligible ? '가능' : '불가'} (총 잔액 ${r.totalBalance})`)
  }

  const applyLoan = async ()=>{
    if(!user){ setMsg('로그인 후 이용하세요'); return }
    const amount = Number(prompt('대출 신청 금액을 입력하세요', '1000'))
    if(!amount) return
    const r = await bankApi.applyLoan(user.id, amount)
    setMsg('대출 신청 완료: ID '+r.id+' 상태:'+r.status)
  }

  return (
    <div>
      <h2>GTBank 데모</h2>
      <div className='grid'>
        <div>
          <AccountList user={user} refreshKey={refresh} />
        </div>
        <aside className='card'>
          <h3>계좌 추가</h3>
          <select value={newType} onChange={e=>setNewType(e.target.value)}>
            <option value='checking'>체킹</option>
            <option value='savings'>세이빙</option>
          </select>
          <button className='btn' onClick={addAccount}>계좌 추가</button>
          <hr/>
          <h3>대출 테스트</h3>
          <button className='btn' onClick={testLoan}>대출 가능성 검사</button>
          <button className='btn' onClick={applyLoan}>대출 신청</button>
          <p>{msg}</p>
          <hr/>
          <ChatBox user={user} />
        </aside>
      </div>
    </div>
  )
}
