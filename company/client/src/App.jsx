import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import PostsList from './pages/posts/PostsList'
import PostDetail from './pages/posts/PostDetail'
import PostNew from './pages/posts/PostNew'
import QnaList from './pages/qna/QnaList'
import FilesList from './pages/files/FilesList'
import ProductsList from './pages/products/ProductList'
import UsersList from './pages/users/UsersList'
import ChatroomList from './pages/chat/ChatroomList'
import AdminMain from './pages/admin/AdminMain'

export default function App(){
  return (
    <div>
      <nav className="navbar is-primary"><div className="navbar-brand"><Link className="navbar-item" to="/">Company</Link></div>
      <div className="navbar-menu"><div className="navbar-start">
      <Link className="navbar-item" to="/posts">Posts</Link>
      <Link className="navbar-item" to="/qna">Q&A</Link>
      <Link className="navbar-item" to="/files">Files</Link>
      <Link className="navbar-item" to="/products">Products</Link>
      <Link className="navbar-item" to="/chat">Chat</Link>
      <Link className="navbar-item" to="/admin">Admin</Link>
      </div></div></nav>
      <section className="section"><div className="container">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/posts" element={<PostsList/>} />
          <Route path="/posts/new" element={<PostNew/>} />
          <Route path="/posts/:id" element={<PostDetail/>} />
          <Route path="/qna" element={<QnaList/>} />
          <Route path="/files" element={<FilesList/>} />
          <Route path="/products" element={<ProductsList/>} />
          <Route path="/users" element={<UsersList/>} />
          <Route path="/chat" element={<ChatroomList/>} />
          <Route path="/admin" element={<AdminMain/>} />
        </Routes>
      </div></section></div>
  )
}
