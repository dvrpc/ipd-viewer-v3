import { Box, Typography } from '@mui/material';
import { useAppSelector } from '../../redux/hooks';
import _ipdTractMap from '../../../public/ipdTractMap.json';
import _summaryByIndicator from "../../../public/summaryByIndicator.json"
import _meansByCounty from "../../../public/meansByCounty.json"

import { IpdTractData, IpdTractMap, IndicatorPercentages, SummaryByIndicator, MeansByCounty } from '../../types';

import IndicatorSummary from '../IndicatorSummary/IndicatorSummary';
import { indicatorFieldLabelMapping } from '../../consts';

const ipdTractMap: IpdTractMap = _ipdTractMap;
const summaryByIndicator: SummaryByIndicator = _summaryByIndicator;
const meansByCounty: MeansByCounty = _meansByCounty;

export function DataContent() {
  const selectedTractId = useAppSelector((state) => state.data.selectedTract);
  const tractData: IpdTractData = selectedTractId ? ipdTractMap[selectedTractId] : {} as IpdTractData;

  if (!selectedTractId) return <></>

  const countyId = tractData.statefp + tractData.countyfp

  return (
    <Box className="data-content">
      <p>{`County, ${tractData.mun1}`}</p>
      <p>{`Census Tract: ${tractData.tractce}`} </p>

      {Object.entries(indicatorFieldLabelMapping).map(([label, field]) =>
        <IndicatorSummary
          category={label}
          value={parseFloat(tractData[field as keyof IpdTractData])}
          countyAverage={meansByCounty[countyId][field as keyof IndicatorPercentages]}
          regionalAverage={summaryByIndicator['mean'][field as keyof IndicatorPercentages]}
        />)}
    </Box>
  );
}
