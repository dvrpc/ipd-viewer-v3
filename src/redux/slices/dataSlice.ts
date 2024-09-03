import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { IpdTractData, IndicatorIds, SidebarOptions, BoundaryTypes } from '../../types';

interface DataState {
  isChart: boolean;
  selectedLayer: BoundaryTypes;
  selectedTractData: IpdTractData;
  selectedId: string;
  selectedMunicipality: string;
  previousUrl: string;
  sidebarFilters: {
    selectedContent: SidebarOptions;
    selectedIndicator: IndicatorIds;
    selectedIndicatorPrevious: IndicatorIds;
    selectedBoundaryType: BoundaryTypes;
    selectedBoundaryTypePrevious: BoundaryTypes | '';
  };
}

const initialState: DataState = {
  isChart: true,
  selectedLayer: 'tract',
  selectedTractData: {} as IpdTractData,
  selectedId: '',
  selectedMunicipality: '',
  previousUrl: '',
  sidebarFilters: {
    selectedContent: '',
    selectedIndicator: 'ipd_default',
    selectedIndicatorPrevious: '',
    selectedBoundaryType: 'tract',
    selectedBoundaryTypePrevious: '',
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
    setPreviousUrl: (state, action: PayloadAction<string>) => {
      return {
        ...state,
        previousUrl: action.payload,
      };
    },
    setSelectedLayer: (state, action: PayloadAction<BoundaryTypes>) => {
      return {
        ...state,
        selectedLayer: action.payload,
        isChart: action.payload === 'tract',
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
    setSelectedBoundaryType: (state, action: PayloadAction<BoundaryTypes>) => {
      return {
        ...state,
        sidebarFilters: {
          ...state.sidebarFilters,
          selectedBoundaryTypePrevious: state.sidebarFilters.selectedBoundaryType,
          selectedBoundaryType: action.payload,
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
  setPreviousUrl,
  setIsChart,
  setSelectedLayer,
  setSelectedContent,
  setSelectedIndicator,
  setSelectedBoundaryType,
  setSelectedMunicipality,
  resetState,
} = dataSlice.actions;

export default dataSlice.reducer;
