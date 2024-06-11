import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { IndicatorIds, MapOptions, SidebarOptions } from '../../types';

interface SidebarState {
  selectedContent: SidebarOptions;
  selectedIndicator: IndicatorIds;
  selectedIndicatorPrevious: IndicatorIds;
  selectedMapOption: MapOptions;
  selectedMapOptionPrevious: MapOptions | '';
  selectedMunicipality: string;
}

const initialState: SidebarState = {
  selectedContent: '',
  selectedIndicator: 'ipd_default',
  selectedIndicatorPrevious: '',
  selectedMapOption: 'Census Tracts',
  selectedMapOptionPrevious: '',
  selectedMunicipality: '',
};

export const sidebarSlice = createSlice({
  name: 'sidebar',
  initialState,
  reducers: {
    setSelectedContent: (state, action: PayloadAction<SidebarOptions>) => {
      return {
        ...state,
        selectedContent: action.payload,
      };
    },
    setSelectedIndicator: (state, action: PayloadAction<IndicatorIds>) => {
      return {
        ...state,
        selectedIndicatorPrevious: state.selectedIndicator,
        selectedIndicator: action.payload,
      };
    },
    setSelectedMapOption: (state, action: PayloadAction<MapOptions>) => {
      return {
        ...state,
        selectedMapOptionPrevious: state.selectedMapOption,
        selectedMapOption: action.payload,
      };
    },
    setSelectedMunicipality: (state, action: PayloadAction<string>) => {
      return {
        ...state,
        selectedMunicipality: action.payload,
      };
    },
  },
});

// Action creators are generated for each case reducer function
export const { setSelectedContent, setSelectedIndicator, setSelectedMapOption, setSelectedMunicipality } =
  sidebarSlice.actions;

export default sidebarSlice.reducer;
