import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { IpdTractData } from '../../types';

interface DataState {
  selectedTractId: string,
  selectedTractData: IpdTractData;
}

const initialState: DataState = {
  selectedTractId: "",
  selectedTractData: {} as IpdTractData
};

export const dataSlice = createSlice({
  name: 'data',
  initialState,
  reducers: {
    setSelectedTractId: (state, action : PayloadAction<string>) => {
      return {
        ...state,
        selectedTractId: action.payload
      }
    },
    setSelectedTractData: (state, action : PayloadAction<IpdTractData>) => {
      return {
        ...state,
        selectedTractData: action.payload
      }
    }
  }
});

// Action creators are generated for each case reducer function
export const { setSelectedTractId, setSelectedTractData } = dataSlice.actions;

export default dataSlice.reducer;
