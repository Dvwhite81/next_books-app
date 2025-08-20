'use client';

import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { useAppSelector } from './hooks';

type InitialStateType = {
  query: string;
};

const initialState: InitialStateType = {
  query: '',
};

const querySlice = createSlice({
  name: 'query',
  initialState,
  reducers: {
    updateQuery: (state, action: PayloadAction<string>) => {
      console.log('reducer action:', action);
      state.query = action.payload;
    },
  },
});

export const useQuery = () => useAppSelector((state) => state.query);
export const { updateQuery } = querySlice.actions;
export default querySlice.reducer;
