import React from 'react';
import Button from '../../components/ui/Button';
export default function ProductList(){
  const products = [{id:1,name:'Item A'},{id:2,name:'Item B'}];
  return (
    <div>
      <h2>Product List</h2>
      <ul>
        {products.map(p => <li key={p.id}>{p.name} <Button variant="primary">구매</Button></li>)}
      </ul>
    </div>
  );
}