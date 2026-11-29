import { getFeed } from '../services/databaseService.js';

export function getFeedHandler(req, res) {
  try {
    const profiles = getFeed();
    res.json({ profiles });
  } catch (error) {
    console.error('Feed error:', error);
    res.status(500).json({ error: 'Failed to fetch feed' });
  }
}