import { useEffect, useState } from 'react'
import { fetchProducts } from '../api'

export function useProducts(){
  const [products,setProducts] = useState([])
  const [loading,setLoading] = useState(true)

  useEffect(()=>{
    let mounted = true
    fetchProducts().then(data=>{
      if(!mounted) return
      setProducts(data)
      setLoading(false)
    })
    return ()=> mounted = false
  },[])
  return { products, loading }
}
