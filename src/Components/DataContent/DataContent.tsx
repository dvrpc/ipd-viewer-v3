import { Box, CircularProgress, Grid, Typography, styled } from '@mui/material';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import _summaryByIndicator from '../../assets/json/summaryByIndicator.json';
import _meansByCounty from '../../assets/json/meansByCounty.json';
import _ipdMinMax from '../../assets/json/ipdMinMax.json';
import {
  IpdTractData,
  IndicatorPercentages,
  SummaryByIndicator,
  MeansByCounty,
  IpdMinMax,
  Classifier,
  MapOptions,
  IndicatorIds,
} from '../../types';

import IndicatorCard from './IndicatorCard/IndicatorCard';
import { indicatorFieldLabelMapping, expandableIndicatorMap } from './consts';
import TractSummary from './TractSummary';
import TractIndicatorTable from './TractIndicatorTable';
import MunicipalitySummary from './MunicipalitySummary';
import CountySummary from './CountySummary';
import ViewSwitch from './ViewSwitch';
import { useEffect, useMemo, useState } from 'react';
import { setSelectedLayer } from '../../redux/slices/dataSlice';
import IndicatorExpandableContent from './IndicatorCard/IndicatorExpandableContent';

const ipdMinMax: IpdMinMax = _ipdMinMax;
const summaryByIndicator: SummaryByIndicator = _summaryByIndicator;
const meansByCounty: MeansByCounty = _meansByCounty;

type SummaryMap = {
  [key in MapOptions]: JSX.Element;
};

const ScrollableDataContent = styled(Box)(({ theme }) => ({
  ...theme.typography.body2,
  paddingLeft: 16,
  paddingRight: 16,
  paddingTop: 16,
  overflowY: 'auto',
}));

const indicatorFieldLabels = Object.entries(indicatorFieldLabelMapping);

function isLastAndOddElement(index: number) {
  return index == indicatorFieldLabels.length - 1 && index % 2 == 0; //even number is odd in this case
}

export function DataContent() {
  const dispatch = useAppDispatch();
  const tractData = useAppSelector((state) => state.data.selectedTractData);
  const selectedLayer = useAppSelector((state) => state.data.selectedLayer);
  const selectedMapOption = useAppSelector((state) => state.sidebar.selectedMapOption);

  const isLoading = useAppSelector((state) => state.data.isLoading);
  const [isChart, setIsChart] = useState<boolean>(tractData.length === 1);
  const [expandedIndicators, setExpandedIndicators] = useState<number[]>([]);

  const countyId = tractData[0].statefp + tractData[0].countyfp;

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

  const tractTableGroup = useMemo(
    () =>
      tractData.map((tract, index) => {
        return (
          <Box key={index + '_' + tract.geoid20} paddingBottom={1}>
            <Box paddingX={1} display="flex" justifyContent="space-between">
              <Box display="flex">
                <Typography variant="h3" fontWeight={700}>
                  {`${index + 1}/${tractData.length}`}&nbsp;
                </Typography>
                <Typography variant="h3">{`| Census Tract: ${tract.name}`}</Typography>
              </Box>

              <Typography variant="body1">{`Population: ${tract.tot_pp}`}</Typography>
            </Box>
            <TractIndicatorTable tractData={tract} />
          </Box>
        );
      }),
    [tractData],
  );

  const toggleExpand = (index: number) => {
    if (!expandedIndicators.includes(index)) {
      const copy = [...expandedIndicators];
      const isOdd = index % 2 !== 0;
      const pairedIndex = isOdd ? 1 : -1;
      const filteredCopy = copy.filter((i) => i !== index - pairedIndex);
      filteredCopy.push(index);
      setExpandedIndicators(filteredCopy);

      setExpandedIndicators((expandedIndicators) => [...expandedIndicators, index]);
    } else {
      const copy = [...expandedIndicators];
      const filteredCopy = copy.filter((i) => i !== index);
      setExpandedIndicators(filteredCopy);
    }
  };

  const indicatorChartGrid = useMemo(
    () => (
      <Grid container spacing={2}>
        {indicatorFieldLabels.map(([label, field], index) => {
          const expanded = expandedIndicators.includes(index);
          const isOdd = index % 2 !== 0;
          const hasFirst = expandedIndicators.filter((i) => i == index - 1).length > 0;
          const hasSecond = expandedIndicators.filter((i) => i == index).length > 0;
          return (
            <>
              <IndicatorCard
                index={index}
                isLast={isLastAndOddElement(index)}
                category={label}
                value={parseFloat('' + tractData[0][field as keyof IpdTractData])}
                countyAverage={meansByCounty[countyId][field as keyof IndicatorPercentages]}
                regionalAverage={summaryByIndicator['mean'][field as keyof IndicatorPercentages]}
                min={ipdMinMax[field].min}
                max={ipdMinMax[field].max}
                classifier={('' + tractData[0][(field.split('_')[0] + '_class') as keyof IpdTractData]) as Classifier}
                toggleExpand={toggleExpand}
                expanded={expanded}
              />
              {isOdd && (
                <>
                  <IndicatorExpandableContent label={indicatorFieldLabels[index - 1][0]} open={hasFirst} />
                  <IndicatorExpandableContent label={indicatorFieldLabels[index][0]} open={hasSecond} />
                </>
              )}
              {/* {expandedIndicators.map(index => <IndicatorExpandableContent label={indicatorFieldLabels[index][0]} open/>)} */}
            </>
          );
        })}
      </Grid>
    ),
    [tractData, expandedIndicators],
  );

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
          <ScrollableDataContent>{isChart ? indicatorChartGrid : tractTableGroup}</ScrollableDataContent>
        </Box>
      )}
    </Box>
  );
}
