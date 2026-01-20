import { Box, styled } from '@mui/material';
import { IndicatorLabels } from '../../../types';
import { shouldNotForwardPropsWithKeys } from '../../../utils';

export const indicatorFieldLabelMapping = {
  'Ethnic Minority': 'em_pct',
  Female: 'f_pct',
  'Foreign-Born': 'fb_pct',
  'Limited English Proficiency (LEP)': 'le_pct',
  'Low Income': 'li_pct',
  'Older Adults': 'oa_pct',
  'People with Disabilities': 'd_pct',
  'People of Color': 'rm_pct',
  Youth: 'y_pct',
} as Record<IndicatorLabels, string>;

export const expandableIndicatorMap = {
  'Ethnic Minority': false,
  Female: false,
  'Foreign-Born': false,
  'Limited English Proficiency (LEP)': false,
  'Low Income': false,
  'Older Adults': false,
  'People with Disabilities': false,
  'People of Color': true,
  Youth: false,
};

type ItemProps = {
  print: boolean;
};

export const TitleWrapper = styled(Box, {
  shouldForwardProp: shouldNotForwardPropsWithKeys<ItemProps>(['print']),
})<ItemProps>(({ print, theme }) => ({
  ...theme.typography.body2,
  textAlign: 'center',
  color: theme.palette.text.secondary,
  ...(!print && { borderBottom: '1px solid rgba(0, 0, 0, 0.12)' }),
  backgroundColor: 'white',
  paddingTop: 8,
  paddingBottom: 8,
  [theme.breakpoints.down('lg')]: {
    marginTop: theme.spacing(4),
  },
}));
