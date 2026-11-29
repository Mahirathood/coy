import { useState, useEffect } from 'react';
import { api } from '../services/api';

export function MatchesList() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadMatches = async () => {
    try {
      setLoading(true);
      const data = await api.getMatches();
      setMatches(data.matches || []);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMatches();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[400px]">
        <div className="flex flex-col items-center gap-4 text-coy-pink">
          <div className="w-12 h-12 border-4 border-coy-pink/20 border-t-coy-pink rounded-full animate-spin" />
          <p className="text-gray-600">Loading matches...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-[400px] gap-4 p-4 text-center">
        <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center">
          <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <p className="text-gray-600">{error}</p>
        <button
          onClick={loadMatches}
          className="px-6 py-2 bg-coy-pink text-white rounded-full font-medium hover:bg-coy-pink-dark transition-colors"
        >
          Retry
        </button>
      </div>
    );
  }

  if (matches.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[400px] p-8 text-center">
        <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center mb-6">
          <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">No matches yet</h3>
        <p className="text-gray-600 mb-6 max-w-xs">
          Start swiping to find your match! When you both like each other, it'll show up here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {matches.map((match) => (
        <MatchCard key={match.id} match={match} />
      ))}
    </div>
  );
}

function MatchCard({ match }) {
  return (
    <div className="flex items-center gap-4 p-4 bg-white rounded-2xl card-shadow hover:shadow-lg transition-shadow">
      <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-coy-pink/20">
        <img
          src={match.photo}
          alt={match.name}
          className="w-full h-full object-cover"
          onError={(e) => { e.target.src = '/images/profile-placeholder.jpg'; }}
        />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline gap-2">
          <h3 className="text-lg font-bold text-gray-900 truncate">{match.name}, {match.age}</h3>
          <span className="text-sm text-gray-500 flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {match.city}
          </span>
        </div>
        <p className="text-gray-600 text-sm mt-1 truncate">{match.bio}</p>
        <div className="flex flex-wrap gap-1.5 mt-2">
          {match.interests.slice(0, 3).map((interest, i) => (
            <span
              key={i}
              className="px-2.5 py-0.5 text-xs font-medium text-coy-pink bg-coy-pink/10 rounded-full"
            >
              {interest}
            </span>
          ))}
        </div>
      </div>
      <button className="w-10 h-10 rounded-full bg-coy-pink/10 text-coy-pink flex items-center justify-center hover:bg-coy-pink/20 transition-colors flex-shrink-0" aria-label="Chat">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      </button>
    </div>
  );
}