const { EntitySchema } = require('typeorm')
module.exports = new EntitySchema({ name:'Qna', tableName:'qna', columns:{ id:{primary:true,type:'int',generated:true}, question:{type:'text'}, author:{type:'varchar',nullable:true}, createdAt:{type:'timestamp',createDate:true} } })
