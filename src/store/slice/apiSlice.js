import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  macbook: null,
};

const reducers = {
  setMacbook: (state, action) => {
    state.macbook = action.payload;
  },
};

const apiSlice = createSlice({
  name: 'api',
  initialState,
  reducers: reducers,
});

export const { setMacbook } = apiSlice.actions;

export const fetchMacbook = () => async dispatch => {
  const response = await fetch('https://api.restful-api.dev/objects/7');
  const data = await response.json();
  dispatch(setMacbook(data));
};

export default apiSlice.reducer;
