import { useState, useEffect } from 'react';

export function ProfileCard({ profile, offset, isDragging, rotate }) {
  const [imageError, setImageError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(false);
    setImageError(false);
  }, [profile.id]);

  const style = {
    transform: `translateX(${offset.x}px) rotate(${rotate}deg)`,
    transition: isDragging ? 'none' : 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
  };

  const rotation = offset.x / 15;
  const opacity = Math.max(0, 1 - Math.abs(offset.x) / 400);
  const likeOpacity = offset.x > 0 ? Math.min(offset.x / 150, 1) : 0;
  const passOpacity = offset.x < 0 ? Math.min(Math.abs(offset.x) / 150, 1) : 0;

  return (
    <div
      className="relative w-full max-w-sm mx-auto rounded-2xl overflow-hidden card-shadow bg-white animate-in"
      style={style}
      role="button"
      tabIndex={0}
      aria-label={`${profile.name}, ${profile.age}, ${profile.city}`}
    >
      <div className="relative h-[500px] bg-gray-100">
        {!imageError && !isLoaded ? (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-coy-pink/10 to-coy-pink/5">
            <div className="animate-pulse text-coy-pink text-2xl">Loading...</div>
          </div>
        ) : imageError ? (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-coy-pink/10 to-coy-pink/5">
            <svg className="w-24 h-24 text-coy-pink/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        ) : (
          <img
            src={profile.photo}
            alt={`${profile.name}'s profile photo`}
            className="w-full h-full object-cover"
            onLoad={() => setIsLoaded(true)}
            onError={() => setImageError(true)}
          />
        )}
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="flex items-baseline justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-white">{profile.name}, {profile.age}</h2>
              <p className="text-white/90 flex items-center gap-1 mt-0.5">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {profile.city}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <p className="text-gray-700 mb-4 leading-relaxed">{profile.bio}</p>
        
        <div className="flex flex-wrap gap-2">
          {profile.interests.slice(0, 5).map((interest, i) => (
            <span
              key={i}
              className="px-3 py-1 text-sm font-medium text-coy-pink bg-coy-pink/10 rounded-full"
            >
              {interest}
            </span>
          ))}
        </div>
      </div>

      <div
        className={`absolute top-8 left-8 transform -rotate-6 text-3xl font-bold opacity-${likeOpacity * 100} pointer-events-none transition-opacity`}
        style={{ color: '#22C55E' }}
      >
        LIKE
      </div>
      <div
        className={`absolute top-8 right-8 transform rotate-6 text-3xl font-bold opacity-${passOpacity * 100} pointer-events-none transition-opacity`}
        style={{ color: '#EF4444' }}
      >
        PASS
      </div>
    </div>
  );
}