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
      // naive restore
      setUser({username: localStorage.getItem('gt_user')||'unknown'})
    }
  },[])

  const onLogin = async (username, password) => {
    const res = await bankApi.login(username,password)
    if(res?.token){
      localStorage.setItem('gt_token', res.token)
      localStorage.setItem('gt_user', res.username)
      setUser({username: res.username})
    }
  }

  const onLogout = () => {
    localStorage.removeItem('gt_token')
    localStorage.removeItem('gt_user')
    setUser(null)
    nav('/')
  }

  return (
    <div className='app'>
      <Header user={user} onLogout={onLogout} onLogin={onLogin} />
      <main className='container'>
        <Routes>
          <Route path='/' element={<Home user={user} />} />
          <Route path='/account/:id' element={<Detail user={user} />} />
        </Routes>
      </main>
    </div>
  )
}
