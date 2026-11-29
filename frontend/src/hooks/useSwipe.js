import { useState, useCallback, useRef, useEffect } from 'react';

export function useSwipe(onSwipe, threshold = 100) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const startRef = useRef({ x: 0, y: 0 });
  const elementRef = useRef(null);

  const handleStart = useCallback((clientX, clientY) => {
    startRef.current = { x: clientX, y: clientY };
    setIsDragging(true);
    setOffset({ x: 0, y: 0 });
    elementRef.current?.style.setProperty('transition', 'none');
  }, []);

  const handleMove = useCallback((clientX, clientY) => {
    if (!isDragging) return;
    const dx = clientX - startRef.current.x;
    const dy = clientY - startRef.current.y;
    if (Math.abs(dx) > Math.abs(dy)) {
      setOffset({ x: dx, y: 0 });
    }
  }, [isDragging]);

  const handleEnd = useCallback(() => {
    if (!isDragging) return;
    setIsDragging(false);
    elementRef.current?.style.removeProperty('transition');
    
    const { x } = offset;
    if (Math.abs(x) > threshold) {
      const direction = x > 0 ? 'right' : 'left';
      onSwipe(direction);
    } else {
      setOffset({ x: 0, y: 0 });
    }
  }, [isDragging, offset, onSwipe, threshold]);

  const bindMouse = useCallback((e) => {
    if (e.type === 'mousedown' && e.button !== 0) return;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    handleStart(clientX, clientY);
  }, [handleStart]);

  const bindMouseMove = useCallback((e) => {
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    handleMove(clientX, clientY);
  }, [handleMove]);

  const bindMouseUp = useCallback(() => {
    handleEnd();
  }, [handleEnd]);

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    el.addEventListener('mousedown', bindMouse);
    el.addEventListener('touchstart', bindMouse, { passive: true });
    
    window.addEventListener('mousemove', bindMouseMove);
    window.addEventListener('touchmove', bindMouseMove, { passive: true });
    
    window.addEventListener('mouseup', bindMouseUp);
    window.addEventListener('touchend', bindMouseUp);
    window.addEventListener('touchcancel', bindMouseUp);

    return () => {
      el.removeEventListener('mousedown', bindMouse);
      el.removeEventListener('touchstart', bindMouse);
      window.removeEventListener('mousemove', bindMouseMove);
      window.removeEventListener('touchmove', bindMouseMove);
      window.removeEventListener('mouseup', bindMouseUp);
      window.removeEventListener('touchend', bindMouseUp);
      window.removeEventListener('touchcancel', bindMouseUp);
    };
  }, [bindMouse, bindMouseMove, bindMouseUp]);

  return {
    ref: elementRef,
    offset,
    isDragging,
    rotate: offset.x / 15,
  };
}