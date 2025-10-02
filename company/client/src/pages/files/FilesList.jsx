import React, {useEffect, useState} from 'react'
import { getWithFallback } from '../../shared/api/axios'

export default function FilesList(){
  const [items,setItems]=useState([])
  useEffect(()=>{ getWithFallback('/files','files.json').then(setItems).catch(console.error) },[])
  return (<div><h2 className="title">Files</h2><div className="box">{items.length===0? <p>No files.</p>: <ul>{items.map(f=><li key={f.id}>{f.title} — <small>{f.filename}</small></li>)}</ul>}</div></div>)
}
