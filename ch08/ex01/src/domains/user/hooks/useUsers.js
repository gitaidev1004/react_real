import { useEffect, useState } from 'react'
import { fetchUsers } from '../api'

export function useUsers(){
  const [users,setUsers] = useState([])
  const [loading,setLoading] = useState(true)

  useEffect(()=>{
    let mounted = true
    fetchUsers().then(data=>{
      if(!mounted) return
      setUsers(data)
      setLoading(false)
    })
    return ()=> mounted = false
  },[])
  return { users, loading }
}
