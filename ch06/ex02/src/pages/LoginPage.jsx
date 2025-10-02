import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { login } from '../services/auth'

export default function LoginPage(){
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/home'

  function handleLogin(){
    login()
    // programmatic navigation - restore previous location
    navigate(from, { replace: true })
  }

  return (
    <div className="card">
      <h3>Login</h3>
      <p>Demo login. After login you'll be redirected to original page.</p>
      <button onClick={handleLogin}>Log in</button>
    </div>
  )
}
