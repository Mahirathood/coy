export function Home() {
  return (
    <div className="flex items-center justify-center h-full p-8 text-center">
      <div className="max-w-md">
        <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-coy-pink/10 flex items-center justify-center">
          <svg className="w-12 h-12 text-coy-pink" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-3">Welcome to Coy</h1>
        <p className="text-gray-600 mb-6">
          This is the Home tab placeholder. The main experience is in the Discover tab.
        </p>
        <div className="bg-gray-50 rounded-xl p-6 text-left">
          <h3 className="font-semibold text-gray-900 mb-3">Assignment Features:</h3>
          <ul className="space-y-2 text-gray-600 text-sm">
            <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-coy-pink flex-shrink-0" /> Swipe-based discovery (Discover tab)</li>
            <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-coy-pink flex-shrink-0" /> 32 mock profiles with photos, bios, interests</li>
            <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-coy-pink flex-shrink-0" /> Mutual matching only - no revealed likes</li>
            <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-coy-pink flex-shrink-0" /> Smooth drag animations & button controls</li>
            <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-coy-pink flex-shrink-0" /> Match modal & matches list</li>
            <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-coy-pink flex-shrink-0" /> Persistent data across reloads</li>
          </ul>
        </div>
      </div>
    </div>
  );
}