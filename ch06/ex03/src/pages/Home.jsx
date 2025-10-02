import React from 'react'
import ProductList from '../domains/product/ProductList.jsx'

export default function Home(){
  return (
    <div>
      <h1>환영합니다 — ch07 샘플</h1>
      <p className="small">도메인 중심 구조, 라우팅, 전역 상태 예제</p>
      <section style={{marginTop:16}}>
        <h2>상품</h2>
        <ProductList />
      </section>
    </div>
  )
}
