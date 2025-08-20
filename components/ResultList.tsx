'use client';

import { useEffect, useState } from 'react';

import type { BookResultType } from '@/lib/types';
import { useQuery } from '@/lib/redux/querySlice';
import { useDebounce } from '@/lib/useDebounce';
import ResultItem from './ResultItem';

export default function ResultList() {
  const { query } = useQuery();
  const [results, setResults] = useState<BookResultType[]>([]);

  const debouncedQuery = useDebounce(query);

  useEffect(() => {
    const fetchResults = async () => {
      const response = await fetch(
        `https://www.googleapis.com/books/v1/volumes?q=${debouncedQuery}&printType=books&intitle=${debouncedQuery}`,
      );
      const data = await response.json();

      setResults(data.items);
    };

    if (debouncedQuery.length < 2) {
      console.log('Clearing results');
      setResults([]);
    } else {
      // TODO
      // Filter results?
      console.log('FETCHING');
      fetchResults();
    }
  }, [debouncedQuery]);

  if (!results)
    return (
      <p className="text-center pt-4">No results for this query. Try again</p>
    );

  if (!debouncedQuery.length)
    return <p className="text-center pt-4">Start typing a book or author</p>;

  return (
    <ul className="grid grid-cols-3 gap-2 p-2">
      {results.map((result) => (
        <li key={result.id} className="flex">
          <ResultItem result={result} />
        </li>
      ))}
    </ul>
  );
}
