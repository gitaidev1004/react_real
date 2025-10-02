const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');

const usersRouter = require('./routes/users');
const postsRouter = require('./routes/posts');

const app = express();
app.use(express.json());

// CORS 허용: 개발용은 * 사용, 운영시엔 도메인 지정 권장
app.use(cors({ origin: '*' }));

app.use('/api/users', usersRouter);
app.use('/api/posts', postsRouter);

const PORT = process.env.PORT || 3001;

sequelize.authenticate()
  .then(() => {
    console.log('DB connected');
    app.listen(PORT, () => console.log(`Express server on ${PORT}`));
  })
  .catch(err => {
    console.error('DB connection failed:', err);
  });
