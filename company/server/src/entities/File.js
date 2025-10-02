const { EntitySchema } = require('typeorm')
module.exports = new EntitySchema({ name:'File', tableName:'files', columns:{ id:{primary:true,type:'int',generated:true}, title:{type:'varchar'}, filename:{type:'varchar'}, description:{type:'text',nullable:true}, createdAt:{type:'timestamp',createDate:true} } })
