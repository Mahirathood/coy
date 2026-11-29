import { getDatabase, persistDatabase } from '../db/database.js';

const DEMO_USER_ID = 1;

export function getFeed() {
  const db = getDatabase();

  const swipedProfileIds = db.swipes
    .filter(s => s.from_user_id === DEMO_USER_ID)
    .map(s => s.to_profile_id);

  const excludedIds = [DEMO_USER_ID, ...swipedProfileIds];

  const profiles = db.profiles
    .filter(p => !excludedIds.includes(p.id))
    .map(p => ({ ...p, interests: JSON.parse(p.interests) }))
    .sort((a, b) => a.id - b.id);

  return profiles;
}

export function recordSwipe(profileId, action) {
  const db = getDatabase();

  if (profileId === DEMO_USER_ID) {
    throw new Error('Cannot swipe on yourself');
  }

  if (!['like', 'pass'].includes(action)) {
    throw new Error('Invalid action. Must be "like" or "pass"');
  }

  const profile = db.profiles.find(p => p.id === profileId);
  if (!profile) {
    throw new Error('Profile not found');
  }

  const existingSwipe = db.swipes.find(
    s => s.from_user_id === DEMO_USER_ID && s.to_profile_id === profileId
  );
  if (existingSwipe) {
    throw new Error('Already swiped on this profile');
  }

  let matched = false;
  let matchData = null;

  const newSwipe = {
    id: db.swipes.length + 1,
    from_user_id: DEMO_USER_ID,
    to_profile_id: profileId,
    action,
    created_at: new Date().toISOString()
  };
  db.swipes.push(newSwipe);

  if (action === 'like') {
    const reciprocalLike = db.swipes.find(
      s => s.from_user_id === profileId && s.to_profile_id === DEMO_USER_ID && s.action === 'like'
    );

    if (reciprocalLike) {
      const existingMatch = db.matches.find(
        m => (m.user_one_id === DEMO_USER_ID && m.user_two_id === profileId) ||
             (m.user_one_id === profileId && m.user_two_id === DEMO_USER_ID)
      );

      if (!existingMatch) {
        const newMatch = {
          id: db.matches.length + 1,
          user_one_id: DEMO_USER_ID,
          user_two_id: profileId,
          created_at: new Date().toISOString()
        };
        db.matches.push(newMatch);

        matched = true;
        matchData = {
          id: newMatch.id,
          profile: { id: profile.id, name: profile.name, age: profile.age, photo: profile.photo }
        };
      }
    }
  }

  persistDatabase();
  return { matched, match: matchData };
}

export function getMatches() {
  const db = getDatabase();

  const matches = db.matches
    .filter(m => m.user_one_id === DEMO_USER_ID || m.user_two_id === DEMO_USER_ID)
    .map(m => {
      const profileId = m.user_one_id === DEMO_USER_ID ? m.user_two_id : m.user_one_id;
      const profile = db.profiles.find(p => p.id === profileId);
      return {
        id: m.id,
        profile_id: profile.id,
        name: profile.name,
        age: profile.age,
        photo: profile.photo,
        bio: profile.bio,
        city: profile.city,
        interests: JSON.parse(profile.interests)
      };
    })
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

  return matches;
}