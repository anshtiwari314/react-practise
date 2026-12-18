import { createSlice } from '@reduxjs/toolkit';

const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: (state) => {
      // Redux Toolkit allows "mutating" logic here (uses Immer under the hood)
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },
    incrementByAmount: (state, action) => {
      state.value += action.payload;
    },
  },
});

// Export the auto-generated action creators
export const { increment, decrement, incrementByAmount } = counterSlice.actions;

// Export the reducer to add to the store
export default counterSlice.reducer;
