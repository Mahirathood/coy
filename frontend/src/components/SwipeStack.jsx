import { useState, useCallback, useEffect } from 'react';
import { ProfileCard } from './ProfileCard';
import { useSwipe } from '../hooks/useSwipe';
import { api } from '../services/api';

export function SwipeStack({ onMatch, onEmpty }) {
  const [profiles, setProfiles] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const currentProfile = profiles[currentIndex];
  const nextProfile = profiles[currentIndex + 1];

  const loadFeed = useCallback(async () => {
    try {
      setLoading(true);
      const data = await api.getFeed();
      setProfiles(data.profiles || []);
      setCurrentIndex(0);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadFeed();
  }, [loadFeed]);

  const handleSwipe = useCallback(async (direction) => {
    if (!currentProfile) return;

    const action = direction === 'right' ? 'like' : 'pass';
    
    try {
      const result = await api.swipe(currentProfile.id, action);
      if (result.matched && result.match) {
        onMatch(result.match);
      }
      setCurrentIndex(prev => prev + 1);
    } catch (err) {
      setError(err.message);
    }
  }, [currentProfile, onMatch]);

  const { ref, offset, isDragging, rotate } = useSwipe(handleSwipe);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[500px]">
        <div className="flex flex-col items-center gap-4 text-coy-pink">
          <div className="w-12 h-12 border-4 border-coy-pink/20 border-t-coy-pink rounded-full animate-spin" />
          <p className="text-gray-600">Loading profiles...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-[500px] gap-4 p-4 text-center">
        <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center">
          <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <p className="text-gray-600">{error}</p>
        <button
          onClick={loadFeed}
          className="px-6 py-2 bg-coy-pink text-white rounded-full font-medium hover:bg-coy-pink-dark transition-colors"
        >
          Retry
        </button>
      </div>
    );
  }

  if (profiles.length === 0 || currentIndex >= profiles.length) {
    return (
      <div className="flex items-center justify-center h-[500px]">
        <EmptyState onRefresh={loadFeed} />
      </div>
    );
  }

  return (
    <div className="relative" ref={ref}>
      {nextProfile && (
        <ProfileCard
          profile={nextProfile}
          offset={{ x: 0, y: 0 }}
          isDragging={false}
          rotate={0}
          className="absolute inset-0 -z-10 scale-[0.96] opacity-50 pointer-events-none"
        />
      )}
      <ProfileCard
        profile={currentProfile}
        offset={offset}
        isDragging={isDragging}
        rotate={rotate}
      />
      <div className="flex justify-center gap-4 mt-6">
        <button
          onClick={() => handleSwipe('left')}
          disabled={isDragging}
          className="w-14 h-14 rounded-full bg-white border border-gray-200 flex items-center justify-center text-red-500 hover:bg-red-50 hover:border-red-200 transition-all disabled:opacity-50 active:scale-95 shadow-lg"
          aria-label="Pass"
        >
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
          </svg>
        </button>
        <button
          onClick={() => handleSwipe('right')}
          disabled={isDragging}
          className="w-16 h-16 rounded-full bg-coy-pink flex items-center justify-center text-white hover:bg-coy-pink-dark transition-all disabled:opacity-50 active:scale-95 shadow-xl shadow-coy-pink/30"
          aria-label="Like"
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>
    </div>
  );
}

function EmptyState({ onRefresh }) {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center">
      <div className="w-24 h-24 rounded-full bg-coy-pink/10 flex items-center justify-center mb-6">
        <svg className="w-12 h-12 text-coy-pink" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-2">No more profiles</h3>
      <p className="text-gray-600 mb-6 max-w-xs">
        You've seen everyone in your area. Check back later for new people!
      </p>
      <button
        onClick={onRefresh}
        className="px-8 py-3 bg-coy-pink text-white rounded-full font-medium hover:bg-coy-pink-dark transition-colors"
      >
        Refresh
      </button>
    </div>
  );
}