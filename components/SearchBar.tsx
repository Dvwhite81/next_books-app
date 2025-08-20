'use client';

import { useAppDispatch } from '@/lib/redux/hooks';
import { updateQuery, useQuery } from '@/lib/redux/querySlice';
import { ChangeEvent } from 'react';
import { Input } from './ui/input';

export default function SearchBar() {
  const dispatch = useAppDispatch();
  const { query } = useQuery();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    dispatch(updateQuery(e.target.value));
  };

  return (
    <div className="flex items-center justify-center px-20% py-4 mx-auto bg-gray-600">
      <Input
        className="border-black w-[80%] bg-white"
        type="text"
        id="search"
        value={query}
        onChange={handleChange}
        placeholder="Harry Potter, Stephen King, etc..."
      />
    </div>
  );
}
