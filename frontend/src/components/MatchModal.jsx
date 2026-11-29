import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

export function MatchModal({ match, onClose }) {
  const modalRef = useRef(null);
  const overlayRef = useRef(null);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  useEffect(() => {
    const timer = setTimeout(() => {
      const hearts = document.querySelectorAll('.floating-heart');
      hearts.forEach((heart, i) => {
        heart.style.animationDelay = `${i * 0.1}s`;
      });
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const content = (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="match-title"
    >
      <div
        ref={modalRef}
        className="relative w-full max-w-md bg-white rounded-3xl overflow-hidden shadow-2xl animate-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative p-8 text-center">
          <div className="relative mb-6">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="absolute inset-0 rounded-full border-4 border-coy-pink/30 floating-heart"
                style={{
                  animation: `pulse 2s ease-out infinite`,
                  animationDelay: `${i * 0.2}s`,
                }}
              />
            ))}
            <div className="relative w-28 h-28 mx-auto rounded-full bg-gradient-to-br from-coy-pink to-coy-pink-dark flex items-center justify-center shadow-xl shadow-coy-pink/30">
              <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
          </div>
          
          <h1 id="match-title" className="text-3xl font-bold text-gray-900 mb-2">It's a Match!</h1>
          <p className="text-gray-600 mb-6">You and <span className="font-semibold text-coy-pink">{match.profile.name}</span> liked each other</p>

          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow-lg ring-2 ring-coy-pink/20">
              <img
                src="/images/profile-placeholder.jpg"
                alt="You"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-2xl font-bold text-coy-pink">+</span>
            <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow-lg ring-2 ring-coy-pink/20">
              <img
                src={match.profile.photo}
                alt={match.profile.name}
                className="w-full h-full object-cover"
                onError={(e) => { e.target.src = '/images/profile-placeholder.jpg'; }}
              />
            </div>
          </div>

          <div className="flex gap-3 justify-center">
            <button
              onClick={onClose}
              className="flex-1 max-w-xs py-3 px-6 bg-gray-100 text-gray-700 rounded-full font-medium hover:bg-gray-200 transition-colors"
            >
              Keep Swiping
            </button>
            <button
              onClick={onClose}
              className="flex-1 max-w-xs py-3 px-6 bg-coy-pink text-white rounded-full font-medium hover:bg-coy-pink-dark transition-colors"
            >
              Say Hi
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(content, document.body);
}