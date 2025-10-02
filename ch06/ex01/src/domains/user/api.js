// In real app this would call a backend. Here we simulate.
export async function fetchUsers(){
  await new Promise(r=>setTimeout(r,120))
  return [
    { id:1, name:'Kim K', email:'kim@example.com' },
    { id:2, name:'Lee S', email:'lee@example.com' }
  ]
}
