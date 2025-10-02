import React from 'react'
import { Outlet, Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext.jsx'

export default function ProtectedRoute(){
  const { isAuth } = useAuth()
  const location = useLocation()
  return isAuth ? <Outlet /> : <Navigate to="/login" state={{ from: location }} replace />
}
