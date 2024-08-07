import { Box, CircularProgress, styled } from '@mui/material';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import TractSummary from './TractSummary';
import MunicipalitySummary from './MunicipalitySummary';
import CountySummary from './CountySummary';
import ViewSwitch from './ViewSwitch';
import IndicatorChartGrid from './IndicatorChartGrid';
import TractTableGroup from './TractTableGroup';
import { setIsChart } from '../../redux/slices/dataSlice';
import IndicatorChartKey from './IndicatorChartKey';

const ScrollableDataContent = styled(Box)(({ theme }) => ({
  ...theme.typography.body2,
  paddingLeft: 16,
  paddingRight: 16,
  paddingTop: 16,
  paddingBottom: 32,
  overflowY: 'auto',
}));

export function DataContent() {
  const tractData = useAppSelector((state) => state.data.selectedTractData);
  const selectedLayer = useAppSelector((state) => state.data.selectedLayer);
  const isLoading = useAppSelector((state) => state.data.isLoading);
  const isChart = useAppSelector((state) => state.data.isChart);

  const dispatch = useAppDispatch();

  const summaryMap = {
    'Census Tracts': <TractSummary tractData={tractData[0]} print={false} />,
    Municipalities: <MunicipalitySummary tractData={tractData} print={false} />,
    Counties: <CountySummary tractData={tractData} print={false} />,
  };

  const handleToggle = () => {
    dispatch(setIsChart(!isChart));
  };



  return (
    <Box width="100%" height="100%">
      {isLoading ? (
        <Box display="flex" justifyContent="center" alignItems="center" height="100%">
          <CircularProgress sx={{ height: '200px' }} />
        </Box>
      ) : (
        <Box display="flex" flexDirection="column" height="100%">
          <ViewSwitch
            handleToggle={handleToggle}
            value={isChart ? 'chart' : 'table'}
            untoggleable={tractData.length > 1}
          />
          {summaryMap[selectedLayer]}
          {isChart && <IndicatorChartKey />}
          <ScrollableDataContent>
            {isChart ? (
              <IndicatorChartGrid tractData={tractData} expandable={true} />
            ) : (
              <TractTableGroup tractData={tractData} />
            )}
          </ScrollableDataContent>
        </Box>
      )}
    </Box>
  );
}
