import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { IpdTractData } from '../../types';

interface DataState {
  selectedTractData: IpdTractData[];
}

const initialState: DataState = {
  selectedTractData: [] as IpdTractData[]
};

export const dataSlice = createSlice({
  name: 'data',
  initialState,
  reducers: {
    setSelectedTractData: (state, action: PayloadAction<IpdTractData[]>) => {
      return {
        ...state,
        selectedTractData: action.payload
      }
    }
  }
});

// Action creators are generated for each case reducer function
export const { setSelectedTractData } = dataSlice.actions;

export default dataSlice.reducer;
