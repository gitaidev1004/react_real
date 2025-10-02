import React from "react";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../contexts/CartContext.jsx";
import { useAuth } from "../contexts/AuthContext.jsx";

export default function Header() {
  const { items } = useCart();
  const { isAuth, user, logout } = useAuth();

  return (
    <header className="header">
      <div style={{ fontWeight: 800 }}>
        <Link to="/home">ex03 샘플</Link>
      </div>
      <nav className="nav">
        <NavLink to="/home">Home</NavLink>
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/cart">Cart ({items.length})</NavLink>
        <NavLink to="/dashboard">Dashboard</NavLink>
      </nav>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {isAuth ? (
          <>
            <span className="small">안녕하세요, {user?.name}</span>
            <button className="btn" onClick={logout}>
              로그아웃
            </button>
          </>
        ) : (
          <Link to="/login">
            <button className="btn">로그인</button>
          </Link>
        )}
      </div>
    </header>
  );
}
