import { Box, Grid, Typography } from '@mui/material';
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

const ipdMinMax: IpdMinMax = _ipdMinMax
const summaryByIndicator: SummaryByIndicator = _summaryByIndicator;
const meansByCounty: MeansByCounty = _meansByCounty;

type SummaryMap = {
  [key in MapOptions]: JSX.Element;
};

export function DataContent() {
  const tractData = useAppSelector((state) => state.data.selectedTractData);
  const sidebarSelection = useAppSelector((state) => state.sidebar.selectedMapOption);

  if (!Object.keys(tractData).length) return <></>;

  const countyId = tractData[0].statefp + tractData[0].countyfp;
  const indicatorFieldLabels = Object.entries(indicatorFieldLabelMapping);
  function isLastAndOddElement(index: number) {
    return index == indicatorFieldLabels.length - 1 && index % 2 == 0; //even number is odd in this case
  }

  const summaryMap : SummaryMap = {
    'Census Tracts': <TractSummary tractData={tractData[0]}/>,
    'Municipalities': <MunicipalitySummary tractData={tractData}/>,
    'Counties': <CountySummary tractData={tractData}/>
  }
  


  console.log(tractData.length)

  return (
    <Box className="data-content" boxShadow={2} paddingLeft={2} paddingRight={2} zIndex={1}>
                {summaryMap[sidebarSelection]}
      {tractData.length === 1 ?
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
            <Box marginTop={2}>
              <Box paddingX={1} display='flex' justifyContent='space-between'>
                <Typography variant='h3'>{`${index+1}/${tractData.length+1} Census Tract: ${tract.name}`}</Typography>
                <Typography variant='body1'>{`Population: ${tract.tot_pp}`}</Typography>
              </Box>
              <TractIndicatorTable
                tractData={tract}
              />
            </Box>

          )
        })

      }
    </Box>
  );
}
