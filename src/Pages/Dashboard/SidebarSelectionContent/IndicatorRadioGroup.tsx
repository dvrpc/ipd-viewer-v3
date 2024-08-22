import { Box, FormControl, FormControlLabel, Radio, RadioGroup, Typography } from '@mui/material';
import { useAppDispatch, useAppSelector } from '../../../redux/hooks';
import { Entries, IndicatorIds } from '../../../types';
import { DRAWER_WIDTH, indicatorOptionMap } from '../../../consts';
import { setSelectedIndicator } from '../../../redux/slices/dataSlice';
import { useSearchParams } from 'react-router-dom';
import { decodeSearchParams, encodeSearchParams } from '../Map/utils';

const CIRCLE_RADIUS = 12;

const iconColorMap = {
  ej: 'green',
  title6: 'blue',
  additional: 'gray',
};

const ejIcon = (
  <svg width={CIRCLE_RADIUS * 2} height={CIRCLE_RADIUS * 2}>
    <circle r={CIRCLE_RADIUS} cx={CIRCLE_RADIUS} cy={CIRCLE_RADIUS} fill={iconColorMap['ej']}></circle>
  </svg>
);

const title6Icon = (
  <svg width={CIRCLE_RADIUS * 2} height={CIRCLE_RADIUS * 2}>
    <circle r={CIRCLE_RADIUS} cx={CIRCLE_RADIUS} cy={CIRCLE_RADIUS} fill={iconColorMap['title6']}></circle>
  </svg>
);

const additionalIcon = (
  <svg width={CIRCLE_RADIUS * 2} height={CIRCLE_RADIUS * 2}>
    <circle r={CIRCLE_RADIUS} cx={CIRCLE_RADIUS} cy={CIRCLE_RADIUS} fill={iconColorMap['additional']}></circle>
  </svg>
);

function IndicatorRadioGroup() {
  const dispatch = useAppDispatch();
  const selectedIndicator = useAppSelector((state) => state.data.sidebarFilters.selectedIndicator);
  const [searchParams, setSearchParams] = useSearchParams();

  const handleSelect = (id: IndicatorIds) => {
    dispatch(setSelectedIndicator(id));
    const newSearchParams = encodeSearchParams({
      ...decodeSearchParams(searchParams),
      indicator: id,
    });
    if (id === 'ipd_default') {
      newSearchParams.delete('indicator');
    }
    setSearchParams(newSearchParams);
  };

  const indicatorOptionMapEntries = Object.entries(indicatorOptionMap) as Entries<typeof indicatorOptionMap>;

  return (
    <Box paddingLeft={2}>
      <FormControl>
        <RadioGroup
          aria-labelledby="demo-radio-buttons-group-label"
          value={selectedIndicator}
          name="radio-buttons-group"
        >
          {indicatorOptionMapEntries.map(([id, info]) => {
            return (
              <Box key={id} display="flex" justifyContent="space-between">
                <FormControlLabel label={info.label} value={id} control={<Radio onClick={() => handleSelect(id)} />} />
                <Box display="flex" alignItems="center" gap={1} paddingRight={2}>
                  {info.ej && ejIcon}
                  {info.title6 && title6Icon}
                  {info.additional && additionalIcon}
                </Box>
              </Box>
            );
          })}
        </RadioGroup>
      </FormControl>
      <Box
        display="flex"
        flexDirection="column"
        gap={1}
        maxWidth={DRAWER_WIDTH - 32}
        borderTop="1px solid rgba(0, 0, 0, 0.12)"
        paddingTop={1}
      >
        <Box display="flex" gap={1}>
          {ejIcon}
          <Typography variant="body1">Environmental Justice</Typography>
        </Box>
        <Box display="flex" gap={1}>
          {title6Icon}
          <Typography variant="body1">Title VI</Typography>
        </Box>
        <Box display="flex" gap={1}>
          {additionalIcon}
          <Typography variant="body1">{`Additional nondiscrimination requirements`}</Typography>
        </Box>
      </Box>
    </Box>
  );
}

export default IndicatorRadioGroup;
