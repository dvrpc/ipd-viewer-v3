import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { IndicatorIds, SidebarOptions } from '../../types';

interface SidebarState {
  selectedContent: SidebarOptions;
  selectedIndicator: IndicatorIds;
  selectedIndicatorPrevious: IndicatorIds;
}

const initialState: SidebarState = {
    selectedContent: '',
    selectedIndicator: 'ipd_default',
    selectedIndicatorPrevious: ''

};

export const sidebarSlice = createSlice({
  name: 'sidebar',
  initialState,
  reducers: {
    setSelectedContent: (state, action: PayloadAction<SidebarOptions>) => {
      return {
        ...state,
        selectedContent: action.payload
      };
    },
    setSelectedIndicator: (state, action: PayloadAction<IndicatorIds>) => {
      return {
        ...state,
        selectedIndicatorPrevious: state.selectedIndicator,
        selectedIndicator: action.payload
      };
    },
  }
});

// Action creators are generated for each case reducer function
export const { setSelectedContent, setSelectedIndicator } = sidebarSlice.actions;

export default sidebarSlice.reducer;
