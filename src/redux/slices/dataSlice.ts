import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { IpdTractData, CensusBreakdown, IndicatorIds, MapOptions, SidebarOptions } from '../../types';

interface DataState {
  selectedTractData: IpdTractData[];
  isChart: boolean;
  isLoading: boolean;
  selectedLayer: MapOptions;
  censusBreakdown: CensusBreakdown;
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
  selectedTractData: [] as IpdTractData[],
  isChart: false,
  isLoading: false,
  selectedLayer: 'Census Tracts',
  censusBreakdown: {} as CensusBreakdown,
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
    setSelectedTractData: (state, action: PayloadAction<IpdTractData[]>) => {
      const length = action.payload.length;
      let newIsChart = state.isChart;

      //cases to switch chart, other permutations do not change value
      if (state.isChart && length > 1) {
        newIsChart = false;
      }

      if (!state.isChart && length === 1) {
        newIsChart = true;
      }

      let newSelectedLayer = state.selectedLayer;

      if (state.selectedLayer !== state.sidebarFilters.selectedMapOption) {
        newSelectedLayer = state.sidebarFilters.selectedMapOption;
      }

      return {
        ...state,
        selectedTractData: action.payload,
        selectedLayer: newSelectedLayer,
        isChart: newIsChart,
      };
    },
    setIsLoading: (state, action: PayloadAction<boolean>) => {
      return {
        ...state,
        isLoading: action.payload,
      };
    },
    setIsChart: (state, action: PayloadAction<boolean>) => {
      return {
        ...state,
        isChart: action.payload,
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
      return initialState
    },
  },

});

// Action creators are generated for each case reducer function
export const {
  setSelectedTractData,
  setIsLoading,
  setIsChart,
  setSelectedLayer,
  setTractBreakdown,
  setSelectedContent,
  setSelectedIndicator,
  setSelectedMapOption,
  setSelectedMunicipality,
  resetState
} = dataSlice.actions;

export default dataSlice.reducer;
