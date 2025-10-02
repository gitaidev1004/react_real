import axios from 'axios'

const API_BASE = '' // leave empty for demo; real backend would be here

async function fetchMock(){
  const r = await fetch('/mock.json')
  return r.json()
}

export default {
  async login(username, password){
    // try backend first, fallback to mock.json
    try{
      if(API_BASE){
        const r = await axios.post(`${API_BASE}/auth/login`,{username,password})
        return r.data
      }
    }catch(e){}
    const mock = await fetchMock()
    const u = mock.users.find(x=>x.username===username)
    if(u) return { token: u.token, username: u.username }
    return null
  },

  async register(username,password,name){
    try{
      if(API_BASE){
        const r = await axios.post(`${API_BASE}/auth/register`,{username,password,name})
        return r.data
      }
    }catch(e){}
    const mock = await fetchMock()
    const id = Math.max(...mock.users.map(x=>x.id))+1
    const user = {id, username, name, token:'fake-'+Date.now()}
    mock.users.push(user)
    return user
  },

  async getAccounts(userToken){
    try{
      if(API_BASE){
        const r = await axios.get(`${API_BASE}/accounts`, { headers: { Authorization: `Bearer ${userToken}` } })
        return r.data
      }
    }catch(e){}
    const mock = await fetchMock()
    return mock.accounts
  },

  async getAccountDetail(id){
    try{
      if(API_BASE){
        const r = await axios.get(`${API_BASE}/accounts/${id}`)
        return r.data
      }
    }catch(e){}
    const mock = await fetchMock()
    return mock.accounts.find(a=>String(a.id)===String(id))
  },

  async addAccount(userId, type){
    try{
      if(API_BASE){
        const r = await axios.post(`${API_BASE}/accounts`, {userId,type})
        return r.data
      }
    }catch(e){}
    const mock = await fetchMock()
    const id = Math.floor(100 + Math.random()*900)
    const a = { id, userId, type, balance:0, currency:'KRW' }
    mock.accounts.push(a)
    return a
  },

  async closeAccount(id){
    try{
      if(API_BASE){
        const r = await axios.delete(`${API_BASE}/accounts/${id}`)
        return r.data
      }
    }catch(e){}
    // mock: just return success
    return { success: true }
  },

  async loanEligibilityTest(userId){
    // simple heuristic: total balance >= 1000 => eligible
    const mock = await fetchMock()
    const accounts = mock.accounts.filter(a=>a.userId===userId)
    const sum = accounts.reduce((s,a)=>s+a.balance,0)
    return { eligible: sum >= 1000, totalBalance: sum }
  },

  async applyLoan(userId, amount){
    try{
      if(API_BASE){
        const r = await axios.post(`${API_BASE}/loans`, {userId, amount})
        return r.data
      }
    }catch(e){}
    // mock: create loan pending
    return { id: Date.now(), userId, status: 'pending', amount }
  }
}
