import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  inputValue: "Default Value",
};

const reducers = {
  changeInputValue: (state, action) => {
    state.inputValue = action.payload;
  },
};

export const inputSlice = createSlice({
  name: 'input',
  initialState: initialState,
  reducers: reducers,
});

export const { changeInputValue } = inputSlice.actions;
export default inputSlice.reducer;
