const { EntitySchema } = require('typeorm')
module.exports = new EntitySchema({ name:'Product', tableName:'products', columns:{ id:{primary:true,type:'int',generated:true}, name:{type:'varchar'}, description:{type:'text',nullable:true}, price:{type:'int'}, stock:{type:'int',default:0}, createdAt:{type:'timestamp',createDate:true} } })
