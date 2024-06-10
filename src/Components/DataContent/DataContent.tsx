import { Box, Grid, Typography, styled } from '@mui/material';
import { useAppSelector } from '../../redux/hooks';
import _summaryByIndicator from '../../assets/json/summaryByIndicator.json';
import _meansByCounty from '../../assets/json/meansByCounty.json';
import _ipdMinMax from "../../assets/json/ipdMinMax.json";
import {
  IpdTractData,
  IndicatorPercentages,
  SummaryByIndicator,
  MeansByCounty,
  IpdMinMax,
  Classifier,
  SidebarOptions,
  MapOptions
} from '../../types';

import IndicatorChart from './IndicatorChart';
import { indicatorFieldLabelMapping } from '../../consts';
import TractSummary from './TractSummary';
import TractIndicatorTable from './TractIndicatorTable';
import MunicipalitySummary from './MunicipalitySummary';
import CountySummary from './CountySummary';
import ViewSwitch from './ViewSwitch';
import { useEffect, useState } from 'react';

const ipdMinMax: IpdMinMax = _ipdMinMax
const summaryByIndicator: SummaryByIndicator = _summaryByIndicator;
const meansByCounty: MeansByCounty = _meansByCounty;

type SummaryMap = {
  [key in MapOptions]: JSX.Element;
};

export function DataContent() {
  const tractData = useAppSelector((state) => state.data.selectedTractData);
  const sidebarSelection = useAppSelector((state) => state.sidebar.selectedMapOption);
  const [isChart, setIsChart] = useState<boolean>(tractData.length === 1);

  useEffect(() => {
    console.log(tractData.length)
    setIsChart(tractData.length === 1)
  }, [tractData])

  if (!Object.keys(tractData).length) return <></>;

  const countyId = tractData[0].statefp + tractData[0].countyfp;
  const indicatorFieldLabels = Object.entries(indicatorFieldLabelMapping);
  function isLastAndOddElement(index: number) {
    return index == indicatorFieldLabels.length - 1 && index % 2 == 0; //even number is odd in this case
  }

  const summaryMap: SummaryMap = {
    'Census Tracts': <TractSummary tractData={tractData[0]} />,
    'Municipalities': <MunicipalitySummary tractData={tractData} />,
    'Counties': <CountySummary tractData={tractData} />
  }

  const ScrollableDataContent = styled(Box)(({ theme }) => ({
    ...theme.typography.body2,
    paddingLeft: 16,
    paddingRight: 16,
    paddingTop: 16,
    // height: 'calc(100vh - 120px)',
    // maxHeight: 'calc(100vh - 120px)',
    overflowY: 'auto'
  }));

  const handleToggle = () => {
    setIsChart(!isChart)
  }






  return (
    <Box className="data-content" boxShadow={2} zIndex={1} width='40%' display='flex' flexDirection='column' height='100%'>
      <ViewSwitch
        handleToggle={handleToggle}
        value={isChart ? 'chart' : 'table'}
        untoggleable={tractData.length > 1}
      />
      {summaryMap[sidebarSelection]}
      <ScrollableDataContent>
        {
          isChart ?
            <>
              <Grid container spacing={2}>
                {indicatorFieldLabels.map(([label, field], index) => (
                  <Grid item xs={isLastAndOddElement(index) ? 12 : 6}>
                    <IndicatorChart
                      category={label}
                      value={parseFloat('' + tractData[0][field as keyof IpdTractData])}
                      countyAverage={
                        meansByCounty[countyId][field as keyof IndicatorPercentages]
                      }
                      regionalAverage={
                        summaryByIndicator['mean'][field as keyof IndicatorPercentages]
                      }
                      min={
                        ipdMinMax[field].min
                      }
                      max={
                        ipdMinMax[field].max
                      }
                      classifier={
                        '' + tractData[0][field.split('_')[0] + '_class' as keyof IpdTractData] as Classifier
                      }
                    />
                  </Grid>
                ))}
              </Grid>
            </>
            :

            tractData.map((tract, index) => {
              return (
                <Box>
                  <Box paddingX={1} display='flex' justifyContent='space-between'>
                    <Box display='flex'>
                      <Typography variant='h3' fontWeight={700}>{`${index + 1}/${tractData.length}`}&nbsp;</Typography>
                      <Typography variant='h3'>{`| Census Tract: ${tract.name}`}</Typography>
                    </Box>

                    <Typography variant='body1'>{`Population: ${tract.tot_pp}`}</Typography>
                  </Box>
                  <TractIndicatorTable
                    tractData={tract}
                  />
                </Box>

              )
            })

        }
      </ScrollableDataContent >
    </Box >
  );
}
