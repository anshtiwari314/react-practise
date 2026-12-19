import { useState, useEffect } from 'react';

export function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cleanup cancels the previous timer if value or delay changes
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
function SearchBar() {
    const [query, setQuery] = useState('');
    const debouncedQuery = useDebounce(query, 400);
  
    useEffect(() => {
      if (debouncedQuery) {
        // Triggers API call only 400ms after typing stops
        fetch(`/api/search?q=${debouncedQuery}`);
      }
    }, [debouncedQuery]);
  
    return (
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search..."
      />
    );
  }
  