import { Box, CSSObject, Card, Collapse, Grid, Paper, Theme, Typography, styled } from '@mui/material';
import { useEffect } from 'react';
import { getCensusBreakdown } from '../../../api/acs';
import EthnicMinorityBreakdown from './IndicatorBreakdown/EthnicMinorityBreakdown';
import { CensusBreakdown } from '../../../types';
import { useAppSelector } from '../../../redux/hooks';

const Item = styled(Card)(({ theme }) => ({
  backgroundColor: theme.palette.secondary.light,
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: theme.palette.text.secondary,
}));

interface Props {
  label: string;
  open: boolean;
}

function IndicatorExpandableContent(props: Props) {
  const censusBreakdown = useAppSelector((state) => state.data.censusBreakdown);
  const { label, open } = props;

  const indicatorContentMap = {
    'Racial Minority': <div></div>,
    'Ethnic Minority': <EthnicMinorityBreakdown censusBreakdown={censusBreakdown} />,
    'Low Income': <div></div>,
    Youth: <div></div>,
    'Older Adults': <div></div>,
    Female: <div></div>,
    'Foreign-Born': <div></div>,
    'Limited English Proficiency (LEP)': <div></div>,
    Disabled: <div></div>,
  };

  const content = indicatorContentMap[label];

  return (
    <Grid item xs={12} sx={{ paddingTop: `0px ${!open && '!important'}` }}>
      <Collapse in={open}>
        <Item>{content}</Item>
      </Collapse>
    </Grid>
  );
}

export default IndicatorExpandableContent;
