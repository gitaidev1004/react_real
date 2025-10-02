import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import MainLayout from './layouts/MainLayout.jsx'
import Home from './pages/Home.jsx'
import Products from './pages/Products.jsx'
import ProductPage from './pages/ProductPage.jsx'
import Cart from './pages/Cart.jsx'
import Login from './pages/Login.jsx'
import DashboardLayout from './pages/dashboard/DashboardLayout.jsx'
import Overview from './pages/dashboard/Overview.jsx'
import Settings from './pages/dashboard/Settings.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'

export default function App(){
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductPage />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />

        {/* Protected nested dashboard */}
        <Route path="/dashboard" element={<ProtectedRoute />}>
          <Route index element={<DashboardLayout><Overview /></DashboardLayout>} />
          <Route path="settings" element={<DashboardLayout><Settings /></DashboardLayout>} />
        </Route>

        <Route path="*" element={<div style={{padding:20}}>404 - 페이지를 찾을 수 없습니다</div>} />
      </Routes>
    </MainLayout>
  )
}
