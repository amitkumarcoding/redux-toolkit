import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  counterValue: 0,
};

const reducers = {
  increment: state => {
    state.counterValue += 1;
  },
  decrement: state => {
    state.counterValue -= 1;
  },
  reset: state => {
    state.counterValue = 0;
  },
};

export const counterSlice = createSlice({
  name: 'counter',
  initialState: initialState,
  reducers: reducers,
});

export const { increment, decrement, reset } = counterSlice.actions;
export default counterSlice.reducer;
