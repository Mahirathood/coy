export function TabBar({ activeTab, onTabChange }) {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 safe-area-bottom z-40">
      <div className="flex justify-around py-3">
        <button
          onClick={() => onTabChange('home')}
          className={`flex flex-col items-center gap-1 px-4 py-2 transition-colors ${
            activeTab === 'home'
              ? 'text-coy-pink'
              : 'text-gray-500'
          }`}
          aria-current={activeTab === 'home' ? 'page' : undefined}
        >
          <svg
            className={`w-6 h-6 ${activeTab === 'home' ? 'fill-current' : ''}`}
            fill={activeTab === 'home' ? 'currentColor' : 'none'}
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
            />
          </svg>
          <span className="text-xs font-medium">Home</span>
        </button>

        <button
          onClick={() => onTabChange('discover')}
          className={`flex flex-col items-center gap-1 px-4 py-2 transition-colors relative ${
            activeTab === 'discover'
              ? 'text-coy-pink'
              : 'text-gray-500'
          }`}
          aria-current={activeTab === 'discover' ? 'page' : undefined}
        >
          <svg
            className={`w-6 h-6 ${activeTab === 'discover' ? 'fill-current' : ''}`}
            fill={activeTab === 'discover' ? 'currentColor' : 'none'}
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <span className="text-xs font-medium">Discover</span>
          {activeTab === 'discover' && (
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-coy-pink rounded-full" />
          )}
        </button>

        <button
          onClick={() => onTabChange('matches')}
          className={`flex flex-col items-center gap-1 px-4 py-2 transition-colors relative ${
            activeTab === 'matches'
              ? 'text-coy-pink'
              : 'text-gray-500'
          }`}
          aria-current={activeTab === 'matches' ? 'page' : undefined}
        >
          <svg
            className={`w-6 h-6 ${activeTab === 'matches' ? 'fill-current' : ''}`}
            fill={activeTab === 'matches' ? 'currentColor' : 'none'}
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
          <span className="text-xs font-medium">Matches</span>
        </button>
      </div>
    </div>
  );
}