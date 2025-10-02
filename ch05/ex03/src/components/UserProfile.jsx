import React, { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';

export default function UserProfile(){
  const { user, login, logout } = useContext(AuthContext);

  return (
    <div className="card">
      {user ? (
        <>
          <p>사용자: {user.name}</p>
          <button onClick={logout}>로그아웃</button>
        </>
      ) : (
        <>
          <p>로그인 필요</p>
          <button onClick={() => login('홍길동')}>로그인</button>
        </>
      )}
    </div>
  );
}
