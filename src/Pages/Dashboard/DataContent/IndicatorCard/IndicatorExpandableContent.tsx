import { Card, Collapse, Grid, styled } from '@mui/material';
import { IndicatorLabels } from '../../../../types';
import Breakdown from './Breakdown';
import {
  disabilityBreakdown,
  lowIncomeBreakdown,
  olderAdultsBreakdown,
  racialMinorityBreakdown,
  youthBreakdown,
} from './consts';
import { BASE_URL } from '../../../../consts';
import { useState } from 'react';

const Item = styled(Card)(({ theme }) => ({
  backgroundColor: theme.palette.primary.light,
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: theme.palette.text.secondary,
}));

interface Props {
  label: IndicatorLabels;
  open: boolean;
}

const placeholderDescription = 'Insert Description Here';

const indicatorContentMap = {
  'Racial Minority': (
    <Breakdown
      description={placeholderDescription}
      link={BASE_URL + 'indicators/#racial_minority'}
      labelMap={racialMinorityBreakdown}
    />
  ),
  'Ethnic Minority': <></>,
  'Low Income': (
    <Breakdown
      description={placeholderDescription}
      link={BASE_URL + 'indicators/#low_income'}
      labelMap={lowIncomeBreakdown}
    />
  ),
  Youth: (
    <Breakdown description={placeholderDescription} link={BASE_URL + 'indicators/#youth'} labelMap={youthBreakdown} />
  ),
  'Older Adults': (
    <Breakdown
      description={placeholderDescription}
      link={BASE_URL + 'indicators/#older_adults'}
      labelMap={olderAdultsBreakdown}
    />
  ),
  Female: <div></div>,
  'Foreign-Born': <div></div>,
  'Limited English Proficiency (LEP)': <div></div>,
  Disabled: (
    <Breakdown
      description={placeholderDescription}
      link={BASE_URL + 'indicators/#disabled'}
      labelMap={disabilityBreakdown}
    />
  ),
  'Indicators of Potential Disadvantage': <></>,
} as unknown as Record<IndicatorLabels, JSX.Element>;

function IndicatorExpandableContent(props: Props) {
  const [showPadding, setShowPadding] = useState(false);
  const { label, open } = props;

  const content = indicatorContentMap[label];

  return (
    <Grid key={label} item xs={12} sx={{ paddingTop: `0px ${!showPadding && '!important'}` }}>
      <Collapse in={open} onEnter={() => setShowPadding(true)} onExited={() => setShowPadding(false)}>
        <Item>{content}</Item>
      </Collapse>
    </Grid>
  );
}

export default IndicatorExpandableContent;
