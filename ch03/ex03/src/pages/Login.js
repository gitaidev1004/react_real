import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Loader from '../components/Loader';
import memberData from '../data/member.json';

export default function Login(){
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setTimeout(() => {
      const user = memberData.find(m => m.id === userId && m.password === password);
      if (user) {
        localStorage.setItem('loginUser', JSON.stringify(user));
        navigate('/home');
      } else {
        setError('로그인 실패: 아이디 또는 비밀번호가 잘못되었습니다.');
      }
      setLoading(false);
    }, 1000);
  };

  return (
    <main className="login-main">
      {loading && <Loader />}
      <form onSubmit={handleSubmit} className="login-form" aria-live="polite">
        <input type="text"
          placeholder="아이디"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          required
        />
        <input type="password"
          placeholder="비밀번호"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <div className="options">
          <label style={{display:'flex', alignItems:'center', gap:8}}>
            <input type="checkbox" /> 자동 로그인
          </label>
          <a href="#!">비밀번호 찾기</a>
        </div>
        <button type="submit">로그인</button>
        {error && <p className="error" role="alert">{error}</p>}
      </form>
    </main>
  );
}
