import { useRef, useEffect, useCallback } from 'react';

export function useDebouncedCallback(fn, delay = 500) {
  const fnRef = useRef(fn);
  const timerRef = useRef(null);

  // Always keep the latest function reference without resetting the timer
  useEffect(() => {
    fnRef.current = fn;
  }, [fn]);

  // Clean up pending timer on unmount
  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  return useCallback((...args) => {
    clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      fnRef.current(...args);
    }, delay);
  }, [delay]);
}

function SearchInput() {
    const handleSearch = useDebouncedCallback((query) => {
      console.log('Fetching results for:', query);
    }, 400);
  
    return (
      <input
        onChange={(e) => handleSearch(e.target.value)}
        placeholder="Type to search..."
      />
    );
  }
  