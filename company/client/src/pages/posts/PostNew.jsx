import React, {useState} from 'react'
import api from '../../shared/api/axios'
import { useNavigate } from 'react-router-dom'

export default function PostNew(){
  const [title,setTitle]=useState(''); const [content,setContent]=useState(''); const [author,setAuthor]=useState('')
  const nav = useNavigate()
  async function submit(e){ e.preventDefault(); try{ await api.post('/posts',{title,content,author}); nav('/posts') }catch(err){ alert('API 실패 - 로컬만 있는 경우 생성 불가') } }
  return (<div><h2 className="title">Create Post</h2><form onSubmit={submit}><div className="field"><label className="label">Title</label><div className="control"><input className="input" value={title} onChange={e=>setTitle(e.target.value)} required /></div></div><div className="field"><label className="label">Author</label><div className="control"><input className="input" value={author} onChange={e=>setAuthor(e.target.value)} required /></div></div><div className="field"><label className="label">Content</label><div className="control"><textarea className="textarea" value={content} onChange={e=>setContent(e.target.value)} required/></div></div><div className="control"><button className="button is-primary" type="submit">Create</button></div></form></div>)
}
