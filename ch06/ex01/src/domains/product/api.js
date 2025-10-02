export async function fetchProducts(){
  await new Promise(r=>setTimeout(r,140))
  return [
    { id:1, title:'Nice Lamp', price:49.99 },
    { id:2, title:'Coffee Mug', price:12.5 }
  ]
}
