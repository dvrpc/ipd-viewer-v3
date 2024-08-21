import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { IpdTractData, CensusBreakdown, IndicatorIds, MapOptions, SidebarOptions } from '../../types';

interface DataState {
  isChart: boolean;
  selectedLayer: MapOptions;
  selectedTractData: IpdTractData;
  selectedId: string;
  sidebarFilters: {
    selectedContent: SidebarOptions;
    selectedIndicator: IndicatorIds;
    selectedIndicatorPrevious: IndicatorIds;
    selectedMapOption: MapOptions;
    selectedMapOptionPrevious: MapOptions | '';
    selectedMunicipality: string;
  };
}

const initialState: DataState = {
  isChart: false,
  selectedLayer: 'Census Tracts',
  selectedTractData: {} as IpdTractData,
  selectedId: '',
  sidebarFilters: {
    selectedContent: '',
    selectedIndicator: 'ipd_default',
    selectedIndicatorPrevious: '',
    selectedMapOption: 'Census Tracts',
    selectedMapOptionPrevious: '',
    selectedMunicipality: '',
  },
};

export const dataSlice = createSlice({
  name: 'data',
  initialState,
  reducers: {
    setSelectedTractData: (state, action: PayloadAction<IpdTractData>) => {
      return {
        ...state,
        selectedTractData: action.payload,
        isChart: true,
      };
    },
    setIsChart: (state, action: PayloadAction<boolean>) => {
      return {
        ...state,
        isChart: action.payload,
      };
    },
    setSelectedId: (state, action: PayloadAction<string>) => {
      return {
        ...state,
        selectedId: action.payload,
      };
    },
    setSelectedLayer: (state, action: PayloadAction<MapOptions>) => {
      return {
        ...state,
        selectedLayer: action.payload,
      };
    },

    setSelectedContent: (state, action: PayloadAction<SidebarOptions>) => {
      return {
        ...state,
        sidebarFilters: {
          ...state.sidebarFilters,
          selectedContent: action.payload,
        },
      };
    },
    setSelectedIndicator: (state, action: PayloadAction<IndicatorIds>) => {
      return {
        ...state,
        sidebarFilters: {
          ...state.sidebarFilters,
          selectedIndicatorPrevious: state.sidebarFilters.selectedIndicator,
          selectedIndicator: action.payload,
        },
      };
    },
    setSelectedMapOption: (state, action: PayloadAction<MapOptions>) => {
      return {
        ...state,
        sidebarFilters: {
          ...state.sidebarFilters,
          selectedMapOptionPrevious: state.sidebarFilters.selectedMapOption,
          selectedMapOption: action.payload,
        },
      };
    },
    setSelectedMunicipality: (state, action: PayloadAction<string>) => {
      return {
        ...state,
        sidebarFilters: {
          ...state.sidebarFilters,
          selectedMunicipality: action.payload,
        },
      };
    },
    resetState: () => {
      return initialState;
    },
  },
});

// Action creators are generated for each case reducer function
export const {
  setSelectedTractData,
  setSelectedId,
  setIsChart,
  setSelectedLayer,
  setSelectedContent,
  setSelectedIndicator,
  setSelectedMapOption,
  setSelectedMunicipality,
  resetState,
} = dataSlice.actions;

export default dataSlice.reducer;
