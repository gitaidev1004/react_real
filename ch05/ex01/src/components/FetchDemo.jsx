import React from 'react';
import useApi from '../hooks/useApi';

const fetchUsers = async () => {
  const response = await fetch('https://jsonplaceholder.typicode.com/users');
  if (!response.ok) throw new Error('네트워크 오류 발생!');
  return response.json();
};

export default function FetchDemo() {
  const { data, loading, error } = useApi(fetchUsers, []);

  if (loading) return <p>⏳ 로딩 중...</p>;
  if (error) return <p>❌ 에러: {error}</p>;

  return (
    <ul>
      {data.map((user) => (
        <li key={user.id}>
          {user.name} ({user.email})
        </li>
      ))}
    </ul>
  );
}
