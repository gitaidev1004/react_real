const express = require('express');
const router = express.Router();
const { Post, User } = require('../models');

router.get('/', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || null;
    const posts = await Post.findAll({
      include: [{ model: User, attributes: ['id','name','email'] }],
      order: [['id','ASC']],
      ...(limit ? { limit } : {})
    });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
