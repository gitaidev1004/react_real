require('reflect-metadata')
const app = require('./app')
const http = require('http')
const server = http.createServer(app)
const io = require('socket.io')(server, { cors: { origin: '*' } })
io.on('connection', socket => {
  console.log('socket connected', socket.id)
  socket.on('message', data => { io.emit('message', data) })
})
const PORT = process.env.PORT || 4000
server.listen(PORT, ()=> console.log(`Server running on http://localhost:${PORT}`))
