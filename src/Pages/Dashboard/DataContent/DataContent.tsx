import { Box, CircularProgress, Typography } from '@mui/material';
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
import { BoundaryTypes } from '../../../types';
import PreviousSelection from './PreviousSelection';
import { ScrollableDataContent } from '../../consts';



export function DataContent() {
  const tractData = useAppSelector((state) => state.data.selectedTractData);
  const selectedLayer = useAppSelector((state) => state.data.selectedLayer);
  const selectedId = useAppSelector((state) => state.data.selectedId);
  const isChart = useAppSelector((state) => state.data.isChart);
  const previousUrl = useAppSelector((state) => state.data.previousUrl);

  const { isLoading } = useGetBoundaryTractDataQuery(selectedId);
  const dispatch = useAppDispatch();

  const summaryMap = {
    tract: <TractSummary tractData={tractData} print={false} />,
    municipality: <MunicipalitySummary print={false} />,
    county: <CountySummary print={false} />,
  } as Record<BoundaryTypes, JSX.Element>;

  const handleToggle = () => {
    dispatch(setIsChart(!isChart));
  };

  const getContentToDisplay = () => {
    if (selectedLayer === 'tract') {
      return isChart ? (
        <IndicatorChartGrid tractData={tractData} expandable={true} />
      ) : (
        <TractIndicatorTable tractData={tractData} />
      );
    } else {
      if (isLoading) {
        return (
          <Box display="flex" justifyContent="center">
            <CircularProgress />
          </Box>
        );
      }
      return <TractTableGroup />;
    }
  };

  return (
    <Box width="100%" height="100%">
      <Box display="flex" flexDirection="column" height="100%" position="relative">
        {previousUrl.includes('id') && <PreviousSelection />}
        <ViewSwitch
          handleToggle={handleToggle}
          value={isChart ? 'chart' : 'table'}
          untoggleable={selectedLayer !== 'tract'}
        />
        {summaryMap[selectedLayer]}
        {isChart && <IndicatorChartKey />}
        <ScrollableDataContent>
          {getContentToDisplay()}
          <Typography paddingTop={2} paddingX={4} variant='body1' fontStyle='italic'>Data Source: U.S. Census, ACS 2019-2023 5-Year Estimates. ACS data are derived from a survey and are subject to sampling variability. </Typography>

        </ScrollableDataContent>
      </Box>
    </Box>
  );
}
