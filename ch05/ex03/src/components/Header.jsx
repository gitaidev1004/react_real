import React, { useContext } from 'react';
import { ThemeContext } from '../contexts/ThemeContext';
import { AuthContext } from '../contexts/AuthContext';

export default function Header() {
  const { theme } = useContext(ThemeContext);
  const { user } = useContext(AuthContext);

  return (
    <header className={`header ${theme}`}>
      <h1>Ex03: Context API Demo</h1>
      <p>{user ? `환영합니다, ${user.name}님!` : '로그인하지 않았습니다.'}</p>
    </header>
  );
}
