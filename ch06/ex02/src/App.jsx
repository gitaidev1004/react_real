import React, { Suspense, lazy } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './routes/Layout'
import LoginPage from './pages/LoginPage'
import NotFound from './pages/NotFound'
import ProtectedRoute from './routes/ProtectedRoute'

const Home = lazy(()=>import('./pages/Home'))
const Products = lazy(()=>import('./pages/Products'))
const ProductDetail = lazy(()=>import('./pages/ProductDetail'))
const Dashboard = lazy(()=>import('./pages/Dashboard'))
const DashboardOverview = lazy(()=>import('./pages/dashboard/Overview'))
const DashboardReports = lazy(()=>import('./pages/dashboard/Reports'))

export default function App(){
  return (
    <div className="app">
      <Suspense fallback={<div>로딩 중...</div>}>
        <Routes>
          <Route path="/" element={<Layout/>}>
            <Route index element={<Navigate to="home" replace />} />
            <Route path="home" element={<Home/>} />
            <Route path="login" element={<LoginPage/>} />
            <Route path="products" >
              <Route index element={<Products/>} />
              <Route path=":id" element={<ProductDetail/>} />
            </Route>

            <Route path="dashboard" element={
              <ProtectedRoute>
                <Dashboard/>
              </ProtectedRoute>
            }>
              <Route index element={<DashboardOverview/>} />
              <Route path="reports" element={<DashboardReports/>} />
            </Route>

            <Route path="*" element={<NotFound/>} />
          </Route>
        </Routes>
      </Suspense>
    </div>
  )
}
