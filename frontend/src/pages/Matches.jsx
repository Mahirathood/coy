import { MatchesList } from '../components/MatchesList';

export function Matches() {
  return (
    <div className="flex flex-col h-full pb-24">
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-gray-100 px-6 py-4">
        <h1 className="text-2xl font-bold text-gray-900">Matches</h1>
      </header>

      <main className="flex-1 overflow-y-auto p-6">
        <div className="max-w-2xl mx-auto">
          <MatchesList />
        </div>
      </main>
    </div>
  );
}