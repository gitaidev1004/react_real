const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('company', 'root', '1234', {
  host: 'localhost',
  dialect: 'mysql',
  logging: false
});

const User = require('./user')(sequelize);
const Post = require('./post')(sequelize);

// associations
User.hasMany(Post, { foreignKey: 'user_id' });
Post.belongsTo(User, { foreignKey: 'user_id' });

module.exports = { sequelize, User, Post };
