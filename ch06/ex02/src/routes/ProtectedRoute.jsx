import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
// naive auth (in-memory) for demo
import { isAuthenticated } from '../services/auth'

export default function ProtectedRoute({ children }){
  const location = useLocation()
  if(isAuthenticated()){
    return children
  }
  return <Navigate to="/login" state={{ from: location }} replace />
}
