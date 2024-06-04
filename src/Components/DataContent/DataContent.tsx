import { Box, Grid } from '@mui/material';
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
  Classifier
} from '../../types';

import IndicatorChart from './IndicatorChart';
import { indicatorFieldLabelMapping } from '../../consts';
import TractSummary from './TractSummary';
import TractIndicatorTable from './TractIndicatorTable';

const ipdMinMax: IpdMinMax = _ipdMinMax
const summaryByIndicator: SummaryByIndicator = _summaryByIndicator;
const meansByCounty: MeansByCounty = _meansByCounty;

export function DataContent() {
  const tractData = useAppSelector((state) => state.data.selectedTractData);

  if (!Object.keys(tractData).length) return <></>;

  const countyId = tractData.statefp + tractData.countyfp;
  const indicatorFieldLabels = Object.entries(indicatorFieldLabelMapping);
  function isLastAndOddElement(index: number) {
    return index == indicatorFieldLabels.length - 1 && index % 2 == 0; //even number is odd in this case
  }


  return (
    <Box className="data-content" boxShadow={2} paddingLeft={2} paddingRight={2} zIndex={1}>
      <TractSummary tractData={tractData} />
      {/* <Grid container spacing={2}>
        {indicatorFieldLabels.map(([label, field], index) => (
          <Grid item xs={isLastAndOddElement(index) ? 12 : 6}>
            <IndicatorChart
              category={label}
              value={parseFloat('' + tractData[field as keyof IpdTractData])}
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
                '' + tractData[field.split('_')[0] + '_class' as keyof IpdTractData] as Classifier
              }
            />
          </Grid>
        ))}
      </Grid> */}
      <TractIndicatorTable
        tractData={tractData}
      />
    </Box>
  );
}
