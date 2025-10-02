import React, { useState, useEffect } from 'react'

export default function PostViewer(){
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    fetch('https://jsonplaceholder.typicode.com/posts/1')
      .then(res => {
        if(!res.ok) throw new Error('네트워크 오류')
        return res.json()
      })
      .then(data => { if(!cancelled){ setPost(data); setLoading(false) } })
      .catch(err => { if(!cancelled){ setError(err.message); setLoading(false) } })

    return () => { cancelled = true }
  }, [])

  return (
    <div className="post-viewer card">
      <h2>API Fetch Example</h2>
      {loading && <p>로딩 중...</p>}
      {error && <p className="error">에러: {error}</p>}
      {!loading && !error && post && (
        <div>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
        </div>
      )}
    </div>
  )
}
