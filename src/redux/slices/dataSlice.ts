import { PayloadAction, createSlice } from '@reduxjs/toolkit';

interface DataState {
  selectedTract: string;
}

const initialState: DataState = {
  selectedTract: ''
};

export const dataSlice = createSlice({
  name: 'data',
  initialState,
  reducers: {
    setSelectedTract: (state, action : PayloadAction<string>) => {
      return {
        ...state,
        selectedTract: action.payload
      }
    }
  }
});

// Action creators are generated for each case reducer function
export const { setSelectedTract } = dataSlice.actions;

export default dataSlice.reducer;
