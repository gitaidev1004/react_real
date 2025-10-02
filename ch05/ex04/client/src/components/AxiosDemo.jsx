import React from 'react'
import axios from 'axios'
import useApi from '../hooks/useApi'

const BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3001'

const AxiosDemo = () => {
  const fetchPosts = async () => {
    const res = await axios.get(`${BASE}/api/posts?limit=5`);
    return res.data;
  };

  const { data, loading, error } = useApi(fetchPosts, []);

  if (loading) return <p>⏳ 로딩 중...</p>;
  if (error) return <p>❌ 에러: {error}</p>;

  return (
    <div>
      {data.map((post) => (
        <div key={post.id} className="card">
          <h3>{post.title}</h3>
          <p>{post.body}</p>
          {post.User && <small>작성자: {post.User.name}</small>}
        </div>
      ))}
    </div>
  );
};

export default AxiosDemo;
