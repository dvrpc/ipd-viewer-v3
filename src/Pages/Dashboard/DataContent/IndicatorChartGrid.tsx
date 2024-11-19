import { Fragment, memo, useState } from 'react';
import { Grid, useMediaQuery } from '@mui/material';
import _summaryByIndicator from '../../../assets/json/summaryByIndicator.json';
import _ipdMinMax from '../../../assets/json/ipdMinMax.json';
import { IpdTractData, IndicatorPercentages, SummaryByIndicator, IpdMinMax, Classifier, Entries } from '../../../types';

import IndicatorCard from './IndicatorCard/IndicatorCard';
import IndicatorExpandableContent from './IndicatorCard/IndicatorExpandableContent';
import { indicatorFieldLabelMapping } from './consts';
import theme from '../../../theme';

const ipdMinMax: IpdMinMax = _ipdMinMax;
const summaryByIndicator: SummaryByIndicator = _summaryByIndicator;
const indicatorFieldLabels = Object.entries(indicatorFieldLabelMapping) as Entries<typeof indicatorFieldLabelMapping>;

interface Props {
  tractData: IpdTractData;
  expandable: boolean;
}
const IndicatorChartGrid = memo(function IndicatorChartGrid(props: Props) {
  const { tractData, expandable } = props;

  const [expandedIndicators, setExpandedIndicators] = useState<number[]>([]);
  const fullRow = useMediaQuery(theme.breakpoints.down('xl'));

  const toggleExpand = (index: number) => {
    if (!expandedIndicators.includes(index)) {
      const copy = [...expandedIndicators];
      const isOdd = index % 2 !== 0;
      const pairedIndex = isOdd ? 1 : -1;
      const filteredCopy = copy.filter((i) => i !== index - pairedIndex);
      filteredCopy.push(index);
      setExpandedIndicators(fullRow ? copy : filteredCopy);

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
          <Fragment key={index}>
            <IndicatorCard
              index={index}
              isLast={isLast}
              category={label}
              value={parseFloat('' + tractData[field as keyof IpdTractData])}
              regionalAverage={summaryByIndicator['mean'][field as keyof IndicatorPercentages]}
              min={ipdMinMax[field].min}
              max={ipdMinMax[field].max}
              classifier={('' + tractData[(field.split('_')[0] + '_class') as keyof IpdTractData]) as Classifier}
              toggleExpand={toggleExpand}
              expanded={expanded}
              expandable={expandable}
            />
            {isOdd && !fullRow && (
              <>
                <IndicatorExpandableContent label={indicatorFieldLabels[index - 1][0]} open={hasFirst} />
                <IndicatorExpandableContent label={indicatorFieldLabels[index][0]} open={hasSecond} />
              </>
            )}
            {(isLast || fullRow) && (
              <IndicatorExpandableContent label={indicatorFieldLabels[index][0]} open={hasSecond} />
            )}
          </Fragment>
        );
      })}
    </Grid>
  );
});

export default IndicatorChartGrid;
