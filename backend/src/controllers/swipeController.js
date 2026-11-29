import { recordSwipe } from '../services/databaseService.js';

export function swipeHandler(req, res) {
  try {
    const { profileId, action } = req.body;

    if (!profileId || !action) {
      return res.status(400).json({ error: 'profileId and action are required' });
    }

    const profileIdNum = parseInt(profileId, 10);
    if (isNaN(profileIdNum)) {
      return res.status(400).json({ error: 'Invalid profileId' });
    }

    const result = recordSwipe(profileIdNum, action);
    res.json({ success: true, ...result });
  } catch (error) {
    console.error('Swipe error:', error);
    
    if (error.message === 'Cannot swipe on yourself') {
      return res.status(400).json({ error: error.message });
    }
    if (error.message === 'Invalid action. Must be "like" or "pass"') {
      return res.status(400).json({ error: error.message });
    }
    if (error.message === 'Profile not found') {
      return res.status(404).json({ error: error.message });
    }
    if (error.message === 'Already swiped on this profile') {
      return res.status(409).json({ error: error.message });
    }

    res.status(500).json({ error: 'Failed to process swipe' });
  }
}