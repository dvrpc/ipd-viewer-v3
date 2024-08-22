import { Box, CircularProgress, styled } from '@mui/material';
import { useAppDispatch, useAppSelector } from '../../../redux/hooks';
import TractSummary from './TractSummary';
import MunicipalitySummary from './MunicipalitySummary';
import CountySummary from './CountySummary';
import ViewSwitch from './ViewSwitch';
import IndicatorChartGrid from './IndicatorChartGrid';
import TractTableGroup from './TractTableGroup';
import { setIsChart } from '../../../redux/slices/dataSlice';
import IndicatorChartKey from './IndicatorChartKey';
import TractIndicatorTable from './TractIndicatorTable';
import { useGetBoundaryTractDataQuery } from '../../../redux/services/ipd';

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
  const selectedId = useAppSelector((state) => state.data.selectedId);
  const isChart = useAppSelector((state) => state.data.isChart);

  const { isLoading } = useGetBoundaryTractDataQuery(selectedId);
  const dispatch = useAppDispatch();

  const summaryMap = {
    'Census Tracts': <TractSummary tractData={tractData} print={false} />,
    Municipalities: <MunicipalitySummary print={false} />,
    Counties: <CountySummary print={false} />,
  };

  const handleToggle = () => {
    dispatch(setIsChart(!isChart));
  };

  const getContentToDisplay = () => {
    if (isLoading) {
      return (
        <Box display="flex" justifyContent="center">
          <CircularProgress />
        </Box>
      );
    }
    if (selectedLayer === 'Census Tracts') {
      return isChart ? (
        <IndicatorChartGrid tractData={tractData} expandable={true} />
      ) : (
        <TractIndicatorTable tractData={tractData} />
      );
    } else {
      return <TractTableGroup />;
    }
  };

  return (
    <Box width="100%" height="100%">
      <Box display="flex" flexDirection="column" height="100%">
        <ViewSwitch
          handleToggle={handleToggle}
          value={isChart ? 'chart' : 'table'}
          untoggleable={selectedLayer !== 'Census Tracts'}
        />
        {summaryMap[selectedLayer]}
        {isChart && <IndicatorChartKey />}
        <ScrollableDataContent>{getContentToDisplay()}</ScrollableDataContent>
      </Box>
    </Box>
  );
}
