const { EntitySchema } = require('typeorm')
module.exports = new EntitySchema({ name: 'Post', tableName: 'posts', columns: { id:{primary:true,type:'int',generated:true}, title:{type:'varchar'}, content:{type:'text'}, author:{type:'varchar',nullable:true}, createdAt:{type:'timestamp',createDate:true} } })
