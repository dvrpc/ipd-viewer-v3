import { Box, Grid, Paper, Typography, styled } from '@mui/material';
import { useAppSelector } from '../../redux/hooks';
import _ipdTractMap from '../../../public/ipdTractMap.json';
import _summaryByIndicator from '../../../public/summaryByIndicator.json';
import _meansByCounty from '../../../public/meansByCounty.json';

import {
  IpdTractData,
  IpdTractMap,
  IndicatorPercentages,
  SummaryByIndicator,
  MeansByCounty
} from '../../types';

import IndicatorSummary from '../IndicatorSummary/IndicatorSummary';
import { indicatorFieldLabelMapping } from '../../consts';

const ipdTractMap: IpdTractMap = _ipdTractMap;
const summaryByIndicator: SummaryByIndicator = _summaryByIndicator;
const meansByCounty: MeansByCounty = _meansByCounty;

const TitleWrapper = styled(Box)(({ theme }) => ({
  ...theme.typography.body2,
  textAlign: 'center',
  color: theme.palette.text.secondary,
  paddingBottom: 2
}));


export function DataContent() {
  const selectedTractId = useAppSelector((state) => state.data.selectedTract);
  const tractData: IpdTractData = selectedTractId
    ? ipdTractMap[selectedTractId]
    : ({} as IpdTractData);

  if (!selectedTractId) return <></>;

  const countyId = tractData.statefp + tractData.countyfp;
  const indicatorFieldLabels = Object.entries(indicatorFieldLabelMapping);
  function isLastAndOddElement(index: number) {
    return index == indicatorFieldLabels.length - 1 && index % 2 == 0; //even number is odd in this case
  }

  return (
    <Box className="data-content" paddingLeft={2} paddingRight={2}>
      <TitleWrapper>
        <span
          style={{ fontSize: 32, fontWeight: 'bold' }}
        >{`County, ${tractData.mun1}`}</span>
        <br />
        <span style={{ fontSize: 32, fontWeight: 'bold' }}>
          {`Census Tract: ${tractData.tractce}`}{' '}
        </span>
      </TitleWrapper>

      <Grid container spacing={2}>
        {indicatorFieldLabels.map(([label, field], index) => (
          <Grid item xs={isLastAndOddElement(index) ? 12 : 6}>
            <IndicatorSummary
              category={label}
              value={parseFloat(tractData[field as keyof IpdTractData])}
              countyAverage={
                meansByCounty[countyId][field as keyof IndicatorPercentages]
              }
              regionalAverage={
                summaryByIndicator['mean'][field as keyof IndicatorPercentages]
              }
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
