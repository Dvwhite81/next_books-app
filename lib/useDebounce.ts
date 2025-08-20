'use client';

import { useEffect, useState } from 'react';

export function useDebounce(query: string) {
  const [debouncedQuery, setDebouncedQuery] = useState(query);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 300);

    return () => {
      clearTimeout(timer);
    };
  }, [query]);

  return debouncedQuery;
}
