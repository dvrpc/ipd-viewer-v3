import { Card, Collapse, Grid, styled } from '@mui/material';
import { IndicatorLabels } from '../../../../types';
import Breakdown from './Breakdown';
import {
  disabilityBreakdown,
  disabilityDescription,
  ethnicityDescription,
  foreignBornDescription,
  genderDescription,
  lepDescription,
  lowIncomeBreakdown,
  lowIncomeDescription,
  olderAdultsBreakdown,
  olderAdultsDescription,
  raceDescription,
  racialMinorityBreakdown,
  youthBreakdown,
  youthDescription,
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

const indicatorContentMap = {
  'Racial Minority': (
    <Breakdown
      description={raceDescription}
      link={BASE_URL + 'indicators/#racial_minority'}
      labelMap={racialMinorityBreakdown}
    />
  ),
  'Ethnic Minority': <Breakdown description={ethnicityDescription} link={BASE_URL + 'indicators/#ethnic_minority'} />,
  'Low Income': (
    <Breakdown
      description={lowIncomeDescription}
      link={BASE_URL + 'indicators/#low_income'}
      labelMap={lowIncomeBreakdown}
    />
  ),
  Youth: <Breakdown description={youthDescription} link={BASE_URL + 'indicators/#youth'} labelMap={youthBreakdown} />,
  'Older Adults': (
    <Breakdown
      description={olderAdultsDescription}
      link={BASE_URL + 'indicators/#older_adults'}
      labelMap={olderAdultsBreakdown}
    />
  ),
  Female: <Breakdown description={genderDescription} link={BASE_URL + 'indicators/#female'} />,
  'Foreign-Born': <Breakdown description={foreignBornDescription} link={BASE_URL + 'indicators/#foreign_born'} />,
  'Limited English Proficiency (LEP)': <Breakdown description={lepDescription} link={BASE_URL + 'indicators/#lep'} />,
  'People with Disabilities': (
    <Breakdown
      description={disabilityDescription}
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
