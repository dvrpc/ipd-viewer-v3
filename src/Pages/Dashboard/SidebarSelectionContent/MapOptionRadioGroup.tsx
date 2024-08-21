import { Box, FormControlLabel, Radio, RadioGroup } from '@mui/material';
import { useAppDispatch, useAppSelector } from '../../../redux/hooks';
import { MapOptions } from '../../../types';
import { mapOptions } from '../../../consts';
import { setSelectedMapOption } from '../../../redux/slices/dataSlice';

function MapOptionRadioGroup() {
  const dispatch = useAppDispatch();
  const selectedMapOption = useAppSelector((state) => state.data.sidebarFilters.selectedMapOption);

  const handleSelect = (mapOption: MapOptions) => {
    dispatch(setSelectedMapOption(mapOption));
  };

  return (
    <Box paddingLeft={2}>
      <RadioGroup
        aria-labelledby="demo-radio-buttons-group-label"
        defaultValue={selectedMapOption}
        name="radio-buttons-group"
      >
        {mapOptions.map((value) => (
          <FormControlLabel
            key={value}
            label={value}
            value={value}
            control={<Radio onClick={() => handleSelect(value)} />}
          />
        ))}
      </RadioGroup>
    </Box>
  );
}

export default MapOptionRadioGroup;
