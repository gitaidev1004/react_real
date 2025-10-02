import React from 'react';
import axios from 'axios';
import useApi from '../hooks/useApi';

const api = axios.create({ baseURL: 'https://jsonplaceholder.typicode.com', timeout: 6000 });

const fetchPosts = async () => {
  const response = await api.get('/posts');
  return response.data.slice(0, 5);
};

export default function AxiosDemo() {
  const { data, loading, error } = useApi(fetchPosts, []);

  if (loading) return <p>⏳ 로딩 중...</p>;
  if (error) return <p>❌ 에러: {error}</p>;

  return (
    <div className="cards">
      {data.map((post) => (
        <article key={post.id} className="card">
          <h3>{post.title}</h3>
          <p>{post.body}</p>
        </article>
      ))}
    </div>
  );
}
