// simple mock API helpers (public/*.json)
export async function fetchProducts(){
  const res = await fetch('/products.json')
  if(!res.ok) throw new Error('상품 로드 실패')
  return res.json()
}

export async function mockLogin({ username, password }){
  const res = await fetch('/users.json')
  if(!res.ok) throw new Error('사용자 로드 실패')
  const users = await res.json()
  const u = users.find(x=>x.username===username && x.password===password)
  await new Promise(r=>setTimeout(r, 300))
  if(!u) { const e = new Error('아이디 또는 비밀번호가 일치하지 않습니다'); throw e }
  return { token: createDummyToken(u), user: { id: u.id, username: u.username, name: u.name } }
}

function createDummyToken(user){
  // keep simple: base64 payload with exp
  const payload = { sub: user.id, username: user.username, name: user.name, iat: Math.floor(Date.now()/1000), exp: Math.floor(Date.now()/1000) + 3600 }
  return btoa(JSON.stringify(payload)) + '.sig'
}
