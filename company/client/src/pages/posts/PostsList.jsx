import React, {useEffect, useState} from 'react'
import { Link } from 'react-router-dom'
import { getWithFallback } from '../../shared/api/axios'

export default function PostsList(){
  const [posts, setPosts] = useState([])
  useEffect(()=>{ getWithFallback('/posts', 'posts.json').then(setPosts).catch(console.error) }, [])
  return (<div><h2 className="title">Posts</h2><div className="box">{posts.length===0? <p>No posts.</p>: <ul>{posts.map(p=><li key={p.id}><Link to={'/posts/'+p.id}>{p.title}</Link> — <small>{p.author}</small></li>)}</ul>}</div></div>)
}
