import { Box, styled } from '@mui/material';
import { IndicatorLabels } from '../../../types';
import { shouldNotForwardPropsWithKeys } from '../../../utils';

export const indicatorFieldLabelMapping = {
  'Racial Minority': 'rm_pct',
  'Ethnic Minority': 'em_pct',
  'Low Income': 'li_pct',
  'Foreign-Born': 'fb_pct',
  'Limited English Proficiency (LEP)': 'le_pct',
  Disabled: 'd_pct',
  'Older Adults': 'oa_pct',
  Female: 'f_pct',
  Youth: 'y_pct',
} as Record<IndicatorLabels, string>;

export const expandableIndicatorMap = {
  Disabled: false,
  'Ethnic Minority': false,
  Female: false,
  'Foreign-Born': false,
  'Limited English Proficiency (LEP)': false,
  'Low Income': false,
  'Older Adults': false,
  'Racial Minority': true,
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
}));

// export const TitleWrapper = styled(Box)(({ theme }) => ({
//   ...theme.typography.body2,
//   textAlign: 'center',
//   color: theme.palette.text.secondary,
//   borderBottom: '1px solid rgba(0, 0, 0, 0.12)',
//   backgroundColor: 'white',
//   paddingTop: 8,
//   paddingBottom: 8,
// }));
