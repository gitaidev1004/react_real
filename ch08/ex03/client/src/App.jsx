import React, {useState, useEffect} from 'react'
import { Routes, Route, useNavigate } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import Detail from './pages/Detail'
import bankApi from './api/bankApi'

export default function App(){
  const [user, setUser] = useState(null)
  const nav = useNavigate()

  useEffect(()=>{
    const t = localStorage.getItem('gt_token')
    if(t) {
      setUser({username: localStorage.getItem('gt_user'), id: Number(localStorage.getItem('gt_userId'))})
    }
  },[])

  const onLogin = async (username, password) => {
    const res = await bankApi.login(username,password)
    if(res?.token){
      localStorage.setItem('gt_token', res.token)
      localStorage.setItem('gt_user', res.username)
      localStorage.setItem('gt_userId', res.id)
      setUser({username: res.username, id: res.id})
    }else{
      alert('로그인 실패')
    }
  }

  const onLogout = () => {
    localStorage.removeItem('gt_token')
    localStorage.removeItem('gt_user')
    localStorage.removeItem('gt_userId')
    setUser(null)
    nav('/')
  }

  const onRegister = async (username,name,password) => {
    const r = await bankApi.register(username,password,name)
    if(r?.token){
      localStorage.setItem('gt_token', r.token)
      localStorage.setItem('gt_user', r.username)
      localStorage.setItem('gt_userId', r.id)
      setUser({username: r.username, id: r.id})
    }else{
      alert('회원가입 실패')
    }
  }

  return (
    <div className='app'>
      <Header user={user} onLogout={onLogout} onLogin={onLogin} onRegister={onRegister} />
      <main className='container'>
        <Routes>
          <Route path='/' element={<Home user={user} />} />
          <Route path='/account/:id' element={<Detail user={user} />} />
        </Routes>
      </main>
    </div>
  )
}
