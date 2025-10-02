import React from 'react'
import ProductList from '../domains/product/components/ProductList'
export default function ProductPage(){
  return (
    <section id="products" className="card">
      <h3>Products (domain: product)</h3>
      <ProductList />
    </section>
  )
}
