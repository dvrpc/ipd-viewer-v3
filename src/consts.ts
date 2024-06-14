import { CensusBreakdown, CensusTranslatedVariables, IndicatorIds, IndicatorLabels, MapOptions, t } from './types';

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

export const CensusVariableMap = t({
  B02001_001E: 'rm_uni',
  B02001_003E: 'blk_est',
  B02001_004E: 'aia_est',
  B02001_005E: 'asn_est',
  B02001_006E: 'hpi_est',
  B02001_007E: 'oth_est',
  B02001_008E: 'two_est',
});

export const emptyCensusBreakdown: CensusBreakdown = {
  rm_uni: 0,
  blk_est: 0,
  aia_est: 0,
  asn_est: 0,
  hpi_est: 0,
  oth_est: 0,
  two_est: 0,
};
