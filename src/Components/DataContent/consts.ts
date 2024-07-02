import { Box, styled } from '@mui/material';
import { IndicatorLabels } from '../../types';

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

export const TitleWrapper = styled(Box)(({ theme }) => ({
  ...theme.typography.body2,
  textAlign: 'center',
  color: theme.palette.text.secondary,
  borderBottom: '1px solid rgba(0, 0, 0, 0.12)',
  backgroundColor: 'white',
  paddingTop: 8,
  paddingBottom: 8,
}));
