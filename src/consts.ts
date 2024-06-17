import { CensusBreakdown, CensusBreakdown2, CensusTranslatedVariables, CensusVariables, IndicatorIds, IndicatorLabels, MapOptions, t } from './types';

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

// type abc = Record<CensusVariables, CensusTranslatedVariables>

export const censusVariableMap = t({
  B02001_003E: 'rm_blk_est',
  B02001_004E: 'rm_aia_est',
  B02001_005E: 'rm_asn_est',
  B02001_006E: 'rm_hpi_est',
  B02001_007E: 'rm_oth_est',
  B02001_008E: 'rm_two_est',
  B09001_004E: 'y_un3_est',
  B09001_005E: 'y_5_est',
  B09001_006E: 'y_6to8_est',
  B09001_007E: 'y_9to11_est',
  B09001_008E: 'y_12to14_est',
  B09001_009E: 'y_15to17_est',
  DP05_0015E: 'oa_65to74_est',
  DP05_0016E: 'oa_75to84_est',
  DP05_0017E: 'oa_ov85_est',
});


const empty = Object.values(censusVariableMap).reduce((acc: CensusBreakdown2, curr) => (acc[curr] = 0, acc), {})

export const emptyCensusBreakdown: CensusBreakdown = {
  rm_blk_est: 0,
  rm_aia_est: 0,
  rm_asn_est: 0,
  rm_hpi_est: 0,
  rm_oth_est: 0,
  rm_two_est: 0,
  y_un3_est: 0,
  y_3to4_est: 0,
  y_5_est: 0,
  y_6to8_est: 0,
  y_9to11_est: 0,
  y_12to14_est: 0,
  y_15to17_est: 0,
  oa_65to74_est: 0,
  oa_75to84_est: 0,
  oa_ov85_est: 0,
};
