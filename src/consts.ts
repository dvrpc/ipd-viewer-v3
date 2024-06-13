import { IndicatorIds, IndicatorLabels, MapOptions } from './types';

export const HEADER_HEIGHT = 60;
export const SIDEBAR_WIDTH = 66;

export const indicatorOptionMap = {
  racial_minority: 'Racial Minority',
  ethnic_minority: 'Ethnic Minority',
  low_income: 'Low Income',
  ipd_default: 'Indicators of Potential Disadvantage',
  youth: 'Youth',
  older_adults: 'Older Adults',
  female: 'Female',
  foreign_born: 'Foreign-Born',
  lep: 'Limited English Proficiency (LEP)',
  disabled: 'Disabled',
} as Record<IndicatorIds, IndicatorLabels>;

export const indicatorAbbreviationsMap = {
  d: 'Disabled',
  em: 'Ethnic Minority',
  f: 'Female',
  fb: 'Foreign-Born',
  le: 'Limited English Proficiency (LEP)',
  li: 'Low Income',
  oa: 'Older Adults',
  rm: 'Racial Minority',
  y: 'Youth',
} as Record<string, IndicatorLabels>;


export const mapOptions: MapOptions[] = ['Census Tracts', 'Municipalities', 'Counties'];

export const mapOptionLayerMap = {
  'Census Tracts': 'ipd-fill',
  Municipalities: 'municipality-fill',
  Counties: 'county-fill',
};
