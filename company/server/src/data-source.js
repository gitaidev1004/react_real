const { DataSource } = require('typeorm')
const Post = require('./entities/Post')
const User = require('./entities/User')
const Qna = require('./entities/Qna')
const File = require('./entities/File')
const Product = require('./entities/Product')

const AppDataSource = new DataSource({
  type: 'mysql',
  host: process.env.DB_HOST || '127.0.0.1',
  port: parseInt(process.env.DB_PORT || '3306'),
  username: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '1234',
  database: process.env.DB_NAME || 'company',
  synchronize: true,
  logging: false,
  entities: [Post, User, Qna, File, Product],
})

module.exports = { AppDataSource }
