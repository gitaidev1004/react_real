import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home(){
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('loginUser'));
  const handleLogout = () => {
    localStorage.removeItem('loginUser');
    navigate('/');
  };
  return (
    <div className="home">
      <h2>환영합니다, {user ? user.name : '게스트'}!</h2>
      <p>로그인 성공 화면입니다.</p>
      <button onClick={handleLogout}>로그아웃</button>
    </div>
  );
}
