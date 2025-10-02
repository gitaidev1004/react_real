const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')
const { AppDataSource } = require('./data-source')
const postsRouter = require('./routes/posts.routes')
const qnaRouter = require('./routes/qna.routes')
const filesRouter = require('./routes/files.routes')
const productsRouter = require('./routes/products.routes')
const usersRouter = require('./routes/users.routes')

const app = express()
app.use(cors())
app.use(bodyParser.json())

AppDataSource.initialize()
  .then(()=> console.log('Data Source initialized'))
  .catch(err => console.warn('Data Source init failed, continuing with JSON fallback', err && err.message))

app.use('/api/posts', postsRouter)
app.use('/api/qna', qnaRouter)
app.use('/api/files', filesRouter)
app.use('/api/products', productsRouter)
app.use('/api/users', usersRouter)

app.get('/api/health', (req,res)=> res.json({ok:true}))

module.exports = app
