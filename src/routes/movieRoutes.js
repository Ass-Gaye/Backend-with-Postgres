import express from 'express';

const router = express.Router();

// Define your movie routes here
router.get('/', (req, res) => {
  res.send('Get all movies');
});

export default router;