import axios from 'axios'

const api = axios.create({ baseURL: '/api', timeout: 5000 })

async function getWithFallback(path, fallbackFile){
  try{
    const res = await api.get(path)
    return res.data
  }catch(err){
    console.warn('API failed, using fallback', path, err && err.message)
    const resp = await fetch(`/data/${fallbackFile}`)
    if(!resp.ok) throw new Error('fallback not found')
    return await resp.json()
  }
}

export { api, getWithFallback }
export default api
