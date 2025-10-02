import React, {useEffect, useState} from 'react'
import { getWithFallback } from '../../shared/api/axios'

export default function QnaList(){
  const [items,setItems]=useState([])
  useEffect(()=>{ getWithFallback('/qna','qna.json').then(setItems).catch(console.error) },[])
  return (<div><h2 className="title">Q&A</h2><div className="box">{items.length===0? <p>No questions.</p>: <ul>{items.map(q=><li key={q.id}><strong>{q.question}</strong> — <small>{q.author}</small></li>)}</ul>}</div></div>)
}
