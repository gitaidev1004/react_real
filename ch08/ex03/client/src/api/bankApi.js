import axios from 'axios'
const API_BASE = '/api' // points to server proxy in dev

async function fetchMock(){
  const r = await fetch('/mock.json')
  return r.json()
}

export default {
  async login(username, password){
    try{
      const r = await axios.post(`${API_BASE}/auth/login`,{username,password})
      return r.data
    }catch(e){
      const mock = await fetchMock()
      const u = mock.users.find(x=>x.username===username)
      if(u && password==='password') return { token: u.token, username: u.username, id: u.id }
      return null
    }
  },

  async register(username,password,name){
    try{
      const r = await axios.post(`${API_BASE}/auth/register`,{username,password,name})
      return r.data
    }catch(e){
      const mock = await fetchMock()
      const id = Math.max(...mock.users.map(x=>x.id))+1
      const user = {id, username, name, token:'fake-'+Date.now()}
      mock.users.push(user)
      return user
    }
  },

  async getAccounts(userToken){
    try{
      const r = await axios.get(`${API_BASE}/accounts`)
      return r.data
    }catch(e){
      const mock = await fetchMock()
      return mock.accounts
    }
  },

  async getAccountDetail(id){
    try{
      const r = await axios.get(`${API_BASE}/accounts/${id}`)
      return r.data
    }catch(e){
      const mock = await fetchMock()
      return mock.accounts.find(a=>String(a.id)===String(id))
    }
  },

  async addAccount(userId, type){
    try{
      const r = await axios.post(`${API_BASE}/accounts`, {userId, type})
      return r.data
    }catch(e){
      const mock = await fetchMock()
      const id = Math.floor(100 + Math.random()*900)
      const a = { id, userId, type, balance:0, currency:'KRW' }
      mock.accounts.push(a)
      return a
    }
  },

  async closeAccount(id){
    try{
      const r = await axios.delete(`${API_BASE}/accounts/${id}`)
      return r.data
    }catch(e){
      return { success: true }
    }
  },

  async loanEligibilityTest(userId){
    try{
      const r = await axios.get(`${API_BASE}/loans/eligibility`, { params: { userId } })
      return r.data
    }catch(e){
      const mock = await fetchMock()
      const accounts = mock.accounts.filter(a=>a.userId===userId)
      const sum = accounts.reduce((s,a)=>s+a.balance,0)
      return { eligible: sum >= 1000, totalBalance: sum }
    }
  },

  async applyLoan(userId, amount){
    try{
      const r = await axios.post(`${API_BASE}/loans/apply`, { userId, amount })
      return r.data
    }catch(e){
      return { id: Date.now(), userId, status: 'pending', amount }
    }
  },

  async chat(messages){
    try{
      const r = await axios.post(`${API_BASE}/chat`, { messages })
      return r.data
    }catch(e){
      return { reply: "챗봇 서비스에 연결할 수 없습니다." }
    }
  }
}
