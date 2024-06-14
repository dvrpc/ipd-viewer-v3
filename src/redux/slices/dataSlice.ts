import { Action, PayloadAction, createSlice } from '@reduxjs/toolkit';
import { IpdTractData, MapOptions, SidebarOptions, CensusBreakdown } from '../../types';

interface DataState {
  selectedTractData: IpdTractData[];
  isLoading: boolean;
  selectedLayer: MapOptions;
  censusBreakdown: CensusBreakdown;
}

const initialState: DataState = {
  selectedTractData: [] as IpdTractData[],
  isLoading: false,
  selectedLayer: 'Census Tracts',
  censusBreakdown: {} as CensusBreakdown,
};

export const dataSlice = createSlice({
  name: 'data',
  initialState,
  reducers: {
    setSelectedTractData: (state, action: PayloadAction<IpdTractData[]>) => {
      return {
        ...state,
        selectedTractData: action.payload,
      };
    },
    setIsLoading: (state, action: PayloadAction<boolean>) => {
      return {
        ...state,
        isLoading: action.payload,
      };
    },
    setSelectedLayer: (state, action: PayloadAction<MapOptions>) => {
      return {
        ...state,
        selectedLayer: action.payload,
      };
    },
    setTractBreakdown: (state, action: PayloadAction<CensusBreakdown>) => {
      return {
        ...state,
        censusBreakdown: action.payload,
      };
    },
  },
});

// Action creators are generated for each case reducer function
export const { setSelectedTractData, setIsLoading, setSelectedLayer, setTractBreakdown } = dataSlice.actions;

export default dataSlice.reducer;
