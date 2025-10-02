import React, {useEffect, useState} from 'react'
import { useParams } from 'react-router-dom'
import { getWithFallback } from '../../shared/api/axios'

export default function PostDetail(){
  const {id}=useParams(); const [post,setPost]=useState(null)
  useEffect(()=>{ getWithFallback('/posts/'+id,'posts.json').then(all=>{const p=(Array.isArray(all)?all.find(x=>x.id==id):all); setPost(p)}).catch(console.error) },[id])
  if(!post) return <p>Loading...</p>
  return (<div><h2 className="title">{post.title}</h2><p className="subtitle">by {post.author}</p><div className="content"><p>{post.content}</p></div></div>)
}
