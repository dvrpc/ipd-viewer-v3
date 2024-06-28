import { Card, Collapse, Grid, styled } from '@mui/material';
import { useAppSelector } from '../../../redux/hooks';
import { IndicatorLabels } from '../../../types';
import Breakdown from './Breakdown';
import {
  disabilityBreakdown,
  lowIncomeBreakdown,
  olderAdultsBreakdown,
  racialMinorityBreakdown,
  youthBreakdown,
} from './consts';

const Item = styled(Card)(({ theme }) => ({
  backgroundColor: theme.palette.secondary.light,
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: theme.palette.text.secondary,
}));

interface Props {
  label: IndicatorLabels;
  open: boolean;
}

function IndicatorExpandableContent(props: Props) {
  const { label, open } = props;

  const indicatorContentMap = {
    'Racial Minority': <Breakdown labelMap={racialMinorityBreakdown} />,
    'Ethnic Minority': <></>,
    'Low Income': <Breakdown labelMap={lowIncomeBreakdown} />,
    Youth: <Breakdown labelMap={youthBreakdown} />,
    'Older Adults': <Breakdown labelMap={olderAdultsBreakdown} />,
    Female: <div></div>,
    'Foreign-Born': <div></div>,
    'Limited English Proficiency (LEP)': <div></div>,
    Disabled: <Breakdown labelMap={disabilityBreakdown} />,
    'Indicators of Potential Disadvantage': <></>,
  };

  const content = indicatorContentMap[label];

  return (
    <Grid key={label} item xs={12} sx={{ paddingTop: `0px ${!open && '!important'}` }}>
      <Collapse in={open}>
        <Item>{content}</Item>
      </Collapse>
    </Grid>
  );
}

export default IndicatorExpandableContent;
