import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { IndicatorOptions, SidebarOptions } from '../../types';

interface SidebarState {
  selectedContent: SidebarOptions;
  selectedIndicator: IndicatorOptions;
}

const initialState: SidebarState = {
    selectedContent: '',
    selectedIndicator: ''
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
    }
  }
});

// Action creators are generated for each case reducer function
export const { setSelectedContent } = sidebarSlice.actions;

export default sidebarSlice.reducer;
