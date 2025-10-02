import React, { createContext, useContext, useEffect, useReducer } from 'react'

const CartContext = createContext()

function reducer(state, action){
  switch(action.type){
    case 'INIT': return action.payload
    case 'ADD': {
      const exists = state.find(i=>i.id===action.payload.id)
      if(exists) return state.map(i => i.id===action.payload.id ? {...i, qty:(i.qty||1)+1} : i)
      return [...state, {...action.payload, qty:1}]
    }
    case 'REMOVE': return state.filter(i=>i.id!==action.payload)
    case 'CLEAR': return []
    default: return state
  }
}

export function CartProvider({ children }){
  const [items, dispatch] = useReducer(reducer, [])

  useEffect(()=> {
    const saved = localStorage.getItem('ch07_cart')
    if(saved) dispatch({ type:'INIT', payload: JSON.parse(saved) })
  }, [])

  useEffect(()=> {
    localStorage.setItem('ch07_cart', JSON.stringify(items))
  }, [items])

  const addItem = (product) => dispatch({ type:'ADD', payload:product })
  const removeItem = (id) => dispatch({ type:'REMOVE', payload:id })
  const clear = () => dispatch({ type:'CLEAR' })

  return <CartContext.Provider value={{ items, addItem, removeItem, clear, dispatch }}>{children}</CartContext.Provider>
}

export function useCart(){
  const ctx = useContext(CartContext)
  if(!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
