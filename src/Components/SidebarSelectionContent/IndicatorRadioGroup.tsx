import { Box, FormControlLabel, Radio, RadioGroup, Typography, styled } from '@mui/material';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { IndicatorIds } from '../../types';
import { indicatorOptionMap } from '../../consts';
import { setSelectedIndicator } from '../../redux/slices/sidebarSlice';

const RadioGroupTitleSeparator = styled(Typography)({
  alignSelf: 'center',
  paddingY: 1,
  marginLeft: -2,
});

function IndicatorRadioGroup() {
  const dispatch = useAppDispatch();
  const selectedIndicator = useAppSelector((state) => state.sidebar.selectedIndicator);

  const handleSelect = (id: IndicatorIds) => {
    dispatch(setSelectedIndicator(id));
  };

  return (
    <Box paddingLeft={2}>
      <RadioGroup
        aria-labelledby="demo-radio-buttons-group-label"
        defaultValue={selectedIndicator}
        name="radio-buttons-group"
      >
        {Object.entries(indicatorOptionMap).map(([id, label], index) => {
          return (
            <>
              {index === 0 && (
                <RadioGroupTitleSeparator variant="h3" paddingTop={2}>
                  Title VI Indicators
                </RadioGroupTitleSeparator>
              )}
              {index === 3 && <RadioGroupTitleSeparator variant="h3">Other Indicators</RadioGroupTitleSeparator>}
              <FormControlLabel
                label={label}
                value={id}
                control={<Radio onClick={() => handleSelect(id as IndicatorIds)} />}
              />
            </>
          );
        })}
      </RadioGroup>
    </Box>
  );
}

export default IndicatorRadioGroup;
