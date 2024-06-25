import { Box, CircularProgress, styled } from '@mui/material';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import _summaryByIndicator from '../../assets/json/summaryByIndicator.json';
import _meansByCounty from '../../assets/json/meansByCounty.json';
import _ipdMinMax from '../../assets/json/ipdMinMax.json';

import TractSummary from './TractSummary';
import MunicipalitySummary from './MunicipalitySummary';
import CountySummary from './CountySummary';
import ViewSwitch from './ViewSwitch';
import { useEffect, useState } from 'react';
import { setSelectedLayer } from '../../redux/slices/dataSlice';
import IndicatorChartGrid from './IndicatorChartGrid';
import TractTableGroup from './TractTableGroup';

const ScrollableDataContent = styled(Box)(({ theme }) => ({
  ...theme.typography.body2,
  paddingLeft: 16,
  paddingRight: 16,
  paddingTop: 16,
  overflowY: 'auto',
}));

export function DataContent() {
  const dispatch = useAppDispatch();
  const tractData = useAppSelector((state) => state.data.selectedTractData);
  const selectedLayer = useAppSelector((state) => state.data.selectedLayer);
  const selectedMapOption = useAppSelector((state) => state.sidebar.selectedMapOption);

  const isLoading = useAppSelector((state) => state.data.isLoading);
  const [isChart, setIsChart] = useState<boolean>(tractData.length === 1);

  useEffect(() => {
    if (isChart && tractData.length > 1) {
      setIsChart(false);
    }

    if (!isChart && tractData.length === 1) {
      setIsChart(true);
    }

    if (selectedLayer !== selectedMapOption) {
      dispatch(setSelectedLayer(selectedMapOption));
    }
  }, [tractData]);

  const summaryMap = {
    'Census Tracts': <TractSummary tractData={tractData[0]} />,
    Municipalities: <MunicipalitySummary tractData={tractData} />,
    Counties: <CountySummary tractData={tractData} />,
  };

  const handleToggle = () => {
    setIsChart(!isChart);
  };

  return (
    <Box width="100%" height="100%">
      {isLoading ? (
        <Box display="flex" justifyContent="center" alignItems="center" height="100%">
          <CircularProgress />
        </Box>
      ) : (
        <Box display="flex" flexDirection="column" height="100%">
          <ViewSwitch
            handleToggle={handleToggle}
            value={isChart ? 'chart' : 'table'}
            untoggleable={tractData.length > 1}
          />
          {summaryMap[selectedLayer]}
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
