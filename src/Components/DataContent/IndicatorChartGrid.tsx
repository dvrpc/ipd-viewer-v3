import { memo, useState } from 'react';
import { Grid } from '@mui/material';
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
} from '../../types';

import IndicatorCard from './IndicatorCard/IndicatorCard';
import IndicatorExpandableContent from './IndicatorCard/IndicatorExpandableContent';
import { indicatorFieldLabelMapping } from './consts';

const ipdMinMax: IpdMinMax = _ipdMinMax;
const summaryByIndicator: SummaryByIndicator = _summaryByIndicator;
const indicatorFieldLabels = Object.entries(indicatorFieldLabelMapping);

interface Props {
  tractData: IpdTractData[];
  expandable: boolean;
}
const IndicatorChartGrid = memo(function IndicatorChartGrid(props: Props) {
  const { tractData, expandable } = props;
  const [expandedIndicators, setExpandedIndicators] = useState<number[]>([]);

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

  return (
    <Grid container spacing={2}>
      {indicatorFieldLabels.map(([label, field], index) => {
        const expanded = expandedIndicators.includes(index);
        const isOdd = index % 2 !== 0;
        const hasFirst = expandedIndicators.filter((i) => i == index - 1).length > 0;
        const hasSecond = expandedIndicators.filter((i) => i == index).length > 0;
        const isLast = index == indicatorFieldLabels.length - 1;
        return (
          <>
            <IndicatorCard
              key={index}
              index={index}
              isLast={isLast}
              category={label}
              value={parseFloat('' + tractData[0][field as keyof IpdTractData])}
              regionalAverage={summaryByIndicator['mean'][field as keyof IndicatorPercentages]}
              min={ipdMinMax[field].min}
              max={ipdMinMax[field].max}
              classifier={('' + tractData[0][(field.split('_')[0] + '_class') as keyof IpdTractData]) as Classifier}
              toggleExpand={toggleExpand}
              expanded={expanded}
              expandable={expandable}
            />
            {isOdd && (
              <>
                <IndicatorExpandableContent label={indicatorFieldLabels[index - 1][0]} open={hasFirst} />
                <IndicatorExpandableContent label={indicatorFieldLabels[index][0]} open={hasSecond} />
              </>
            )}
            {isLast && <IndicatorExpandableContent label={indicatorFieldLabels[index][0]} open={hasSecond} />}
            {/* {expandedIndicators.map(index => <IndicatorExpandableContent label={indicatorFieldLabels[index][0]} open/>)} */}
          </>
        );
      })}
    </Grid>
  );
});

export default IndicatorChartGrid;
