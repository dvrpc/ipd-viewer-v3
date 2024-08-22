import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { IpdTractData, IndicatorIds, MapOptions, SidebarOptions } from '../../types';

interface DataState {
  isChart: boolean;
  selectedLayer: MapOptions;
  selectedTractData: IpdTractData;
  selectedId: string;
  selectedMunicipality: string;
  sidebarFilters: {
    selectedContent: SidebarOptions;
    selectedIndicator: IndicatorIds;
    selectedIndicatorPrevious: IndicatorIds;
    selectedMapOption: MapOptions;
    selectedMapOptionPrevious: MapOptions | '';
  };
}

const initialState: DataState = {
  isChart: true,
  selectedLayer: 'Census Tracts',
  selectedTractData: {} as IpdTractData,
  selectedId: '',
  selectedMunicipality: '',
  sidebarFilters: {
    selectedContent: '',
    selectedIndicator: 'ipd_default',
    selectedIndicatorPrevious: '',
    selectedMapOption: 'Census Tracts',
    selectedMapOptionPrevious: '',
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
        isChart: action.payload === 'Census Tracts',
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
        selectedMunicipality: action.payload,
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
