import React, { useContext } from 'react';
import { ThemeContext } from '../contexts/ThemeContext';

export default function ThemeToggler(){
  const { theme, toggleTheme } = useContext(ThemeContext);
  return (
    <div className="card">
      <p>현재 테마: <strong>{theme}</strong></p>
      <button onClick={toggleTheme}>테마 전환</button>
    </div>
  );
}
