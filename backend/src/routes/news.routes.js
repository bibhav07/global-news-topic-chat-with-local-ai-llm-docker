import express from 'express';
import { getTrendingTopics } from '../services/news.service.js';
const router = express.Router();

router.get('/:country', async (req, res) => {
  const topics = await getTrendingTopics(req.params.country);
  res.json(topics);
});

export default router;
