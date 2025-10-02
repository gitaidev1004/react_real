import React, {useEffect, useState} from 'react'
import { getWithFallback } from '../../shared/api/axios'

export default function UsersList(){
  const [items,setItems]=useState([])
  useEffect(()=>{ getWithFallback('/users','users.json').then(setItems).catch(console.error) },[])
  return (<div><h2 className="title">Users</h2><div className="box">{items.length===0? <p>No users.</p>: <ul>{items.map(u=><li key={u.id}>{u.username} — {u.email}</li>)}</ul>}</div></div>)
}
