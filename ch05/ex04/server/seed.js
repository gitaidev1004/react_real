const { sequelize, User, Post } = require('./models');

async function seed() {
  await sequelize.sync(); // 테이블이 이미 있으면 변경 없음
  await User.bulkCreate([
    { name: 'Leanne Graham', email: 'leanne@example.com' },
    { name: 'Ervin Howell', email: 'ervin@example.com' }
  ], { ignoreDuplicates: true });

  const users = await User.findAll();
  await Post.bulkCreate([
    { user_id: users[0].id, title: 'Hello', body: 'First' },
    { user_id: users[0].id, title: 'Second', body: 'Second body' },
    { user_id: users[1].id, title: 'Third', body: 'Third body' },
  ], { ignoreDuplicates: true });

  console.log('seed done');
  process.exit(0);
}

seed();
