import { Box, FormControl, FormControlLabel, Radio, RadioGroup } from '@mui/material';
import { useAppDispatch, useAppSelector } from '../../../redux/hooks';
import { BoundaryTypeLabels } from '../../../types';
import { boundaryTypeLabelToValue, boundaryTypeValueToLabel, mapOptions } from '../../../consts';
import { setSelectedBoundaryType } from '../../../redux/slices/dataSlice';
import { StyledRadio } from './const';

function MapOptionRadioGroup() {
  const dispatch = useAppDispatch();
  const selectedBoundaryType = useAppSelector((state) => state.data.sidebarFilters.selectedBoundaryType);

  const handleSelect = (mapOption: BoundaryTypeLabels) => {
    dispatch(setSelectedBoundaryType(boundaryTypeLabelToValue[mapOption]));
  };

  return (
    <Box paddingLeft={2}>
      <FormControl>
        <RadioGroup
          aria-labelledby="demo-radio-buttons-group-label"
          value={boundaryTypeValueToLabel[selectedBoundaryType]}
          name="radio-buttons-group"
        >
          {mapOptions.map((value) => (
            <FormControlLabel
              key={value}
              label={value}
              value={value}
              control={<StyledRadio onClick={() => handleSelect(value)} />}
            />
          ))}
        </RadioGroup>
      </FormControl>
    </Box>
  );
}

export default MapOptionRadioGroup;
