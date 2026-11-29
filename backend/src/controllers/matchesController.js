import { getMatches } from '../services/databaseService.js';

export function getMatchesHandler(req, res) {
  try {
    const matches = getMatches();
    res.json({ matches });
  } catch (error) {
    console.error('Matches error:', error);
    res.status(500).json({ error: 'Failed to fetch matches' });
  }
}