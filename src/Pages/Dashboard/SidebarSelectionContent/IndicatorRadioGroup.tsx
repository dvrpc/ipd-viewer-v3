import { Box, FormControl, FormControlLabel, RadioGroup, Typography } from '@mui/material';
import { useAppDispatch, useAppSelector } from '../../../redux/hooks';
import { Entries, IndicatorIds, UrlParams } from '../../../types';
import { DRAWER_WIDTH, indicatorOptionMap } from '../../../consts';
import { setSelectedIndicator } from '../../../redux/slices/dataSlice';
import EJ from '../../../assets/images/EJ.svg';
import VI from '../../../assets/images/VI.svg';
import Additional from '../../../assets/images/Additional.svg';
import useUrlParams from '../../../hooks/useUrlParams';
import { StyledRadio } from './const';

const CIRCLE_RADIUS = 12;

const ejIcon = <img src={EJ} alt="environmental justice icon" height={CIRCLE_RADIUS * 2} />;
const title6Icon = <img src={VI} alt="environmental justice icon" height={CIRCLE_RADIUS * 2} />;
const additionalIcon = <img src={Additional} alt="additional icon" height={CIRCLE_RADIUS * 2} />;

function IndicatorRadioGroup() {
  const dispatch = useAppDispatch();
  const selectedIndicator = useAppSelector((state) => state.data.sidebarFilters.selectedIndicator);
  const [, setUrlParams] = useUrlParams();

  const handleSelect = (id: IndicatorIds) => {
    dispatch(setSelectedIndicator(id));
    const newSearchParams: UrlParams = {
      indicator: id,
    };
    if (id === 'ipd_default') {
      delete newSearchParams['indicator'];
    }
    setUrlParams(newSearchParams);
  };

  const indicatorOptionMapEntries = Object.entries(indicatorOptionMap) as Entries<typeof indicatorOptionMap>;

  return (
    <Box paddingLeft={2}>
      <FormControl fullWidth>
        <RadioGroup
          aria-labelledby="demo-radio-buttons-group-label"
          value={selectedIndicator}
          name="radio-buttons-group"
        >
          {indicatorOptionMapEntries.map(([id, info]) => {
            return (
              <Box key={id} display="flex" justifyContent="space-between" width="100%">
                <FormControlLabel
                  label={info.label}
                  value={id}
                  control={<StyledRadio onClick={() => handleSelect(id)} />}
                />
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
          <Typography variant="body1" fontWeight={700}>Environmental Justice</Typography>
        </Box>
        <Box display="flex" gap={1}>
          {title6Icon}
          <Typography variant="body1" fontWeight={700}>Title VI</Typography>
        </Box>
        <Box display="flex" gap={1}>
          {additionalIcon}
          <Typography variant="body1" fontWeight={700}>Additional nondiscrimination requirements</Typography>
        </Box>
      </Box>
    </Box>
  );
}

export default IndicatorRadioGroup;
