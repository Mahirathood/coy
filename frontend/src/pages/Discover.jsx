import { SwipeStack } from '../components/SwipeStack';
import { MatchModal } from '../components/MatchModal';
import { useState } from 'react';

export function Discover() {
  const [match, setMatch] = useState(null);

  const handleMatch = (matchData) => {
    setMatch(matchData);
  };

  const closeMatch = () => {
    setMatch(null);
  };

  return (
    <div className="flex flex-col h-full pb-24">
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-gray-100 px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Discover</h1>
          <div className="w-10" />
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-6">
        <div className="max-w-sm mx-auto">
          <SwipeStack onMatch={handleMatch} />
        </div>
      </main>

      {match && (
        <MatchModal match={match} onClose={closeMatch} />
      )}
    </div>
  );
}