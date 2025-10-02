import React, {useState} from 'react'
import { Link } from 'react-router-dom'

export default function Header({user, onLogout, onLogin, onRegister}){
  const [u,setU] = useState('alice')
  const [p,setP] = useState('password')
  const [showReg,setShowReg] = useState(false)
  const [ruser,setRuser] = useState('')
  const [rname,setRname] = useState('')

  return (
    <header className='header'>
      <div className='brand'><Link to='/'>GTBank</Link></div>
      <nav className='nav'>
        <Link to='/'>홈</Link>
      </nav>
      <div className='auth'>
        {user ? (
          <>
            <span className='user'>안녕하세요, {user.username}</span>
            <button className='btn' onClick={onLogout}>로그아웃</button>
          </>
        ) : (
          <div className='login-inline'>
            <input value={u} onChange={e=>setU(e.target.value)} placeholder='username' />
            <input value={p} onChange={e=>setP(e.target.value)} placeholder='password' type='password' />
            <button className='btn' onClick={()=>onLogin(u,p)}>로그인</button>
            <button className='btn ghost' onClick={()=>setShowReg(s=>!s)}>{showReg?'취소':'회원가입'}</button>
            {showReg && (
              <div className='reg'>
                <input placeholder='username' value={ruser} onChange={e=>setRuser(e.target.value)}/>
                <input placeholder='name' value={rname} onChange={e=>setRname(e.target.value)}/>
                <input placeholder='password' type='password' />
                <button className='btn' onClick={()=>onRegister(ruser,rname,'password')}>등록</button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  )
}
