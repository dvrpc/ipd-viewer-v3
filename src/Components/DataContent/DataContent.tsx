import { Box, Typography } from '@mui/material';
import { useAppSelector } from '../../redux/hooks';
import ipdTractMapUntyped from '../../../public/ipdTractMap.json';
import { IpdTractMap } from '../../types';
import IndicatorSummary from '../IndicatorSummary/IndicatorSummary';

const ipdTractMap: IpdTractMap = ipdTractMapUntyped;

export function DataContent() {
  const selectedTractId = useAppSelector((state) => state.data.selectedTract);
  const tractData = selectedTractId ? ipdTractMap[selectedTractId] : {};

  if(!tractData) return <></>

  return (
    <Box className="data-content">
      <p>{`County, ${tractData.mun1}`}</p>
      <p>{`Census Tract: ${tractData.tractce}`} </p>

      <IndicatorSummary
        category={'youth'}
        value={.25}
        countyAverage={.12}
        regionalAverage={.45}
      />
    </Box>
  );
}
