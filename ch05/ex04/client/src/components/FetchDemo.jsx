import React from 'react'
import useApi from '../hooks/useApi'

const BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3001'

const FetchDemo = () => {
  const fetchUsers = async () => {
    const res = await fetch(`${BASE}/api/users`);
    if (!res.ok) throw new Error('네트워크 오류 발생!');
    return res.json();
  };

  const { data, loading, error } = useApi(fetchUsers, []);

  if (loading) return <p>⏳ 로딩 중...</p>;
  if (error) return <p>❌ 에러: {error}</p>;

  return (
    <ul>
      {data.map((u) => (
        <li key={u.id}>{u.name} ({u.email})</li>
      ))}
    </ul>
  );
};

export default FetchDemo;
