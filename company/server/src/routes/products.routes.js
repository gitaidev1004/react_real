const express = require('express')
const router = express.Router()
const fs = require('fs')
const path = require('path')
const { AppDataSource } = require('../data-source')

async function loadFallback(){
  const p = path.join(__dirname,'../data','products.json')
  if(fs.existsSync(p)) return JSON.parse(fs.readFileSync(p,'utf-8'))
  return []
}

router.get('/', async (req,res)=>{
  try{
    if(AppDataSource.isInitialized){
      const repo = AppDataSource.getRepository('Product')
      const items = await repo.find()
      return res.json(items)
    }
  }catch(e){ console.error(e) }
  const data = await loadFallback()
  res.json(data)
})

router.get('/:id', async (req,res)=>{
  try{
    if(AppDataSource.isInitialized){
      const repo = AppDataSource.getRepository('Product')
      const item = await repo.findOneBy({ id: parseInt(req.params.id) })
      if(item) return res.json(item)
    }
  }catch(e){ console.error(e) }
  const data = await loadFallback()
  const found = (Array.isArray(data)? data.find(x=>x.id==parseInt(req.params.id)) : null)
  if(!found) return res.status(404).json({ error: 'not found' })
  res.json(found)
})

router.post('/', async (req,res)=>{
  try{
    if(AppDataSource.isInitialized){
      const repo = AppDataSource.getRepository('Product')
      const created = repo.create(req.body)
      const saved = await repo.save(created)
      return res.status(201).json(saved)
    }
  }catch(e){ console.error(e) }
  res.status(503).json({ error: 'DB unavailable - create not allowed when running fallback' })
})

module.exports = router
