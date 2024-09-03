import {
  CensusBreakdown,
  CensusTranslatedVariables,
  IndicatorIds,
  IndicatorInfo,
  IndicatorLabels,
  BoundaryTypeLabels,
  BoundaryTypes,
} from './types';

export const HEADER_HEIGHT = 60;
export const SIDEBAR_WIDTH = 66;
export const DRAWER_WIDTH = 360;
export const NAVIGATOR_WIDTH = 400;

export const BASE_URL = process.env.NODE_ENV === 'production' ? '/webmaps/ipd-v3/' : '/';

export const indicatorOptionMap = {
  ethnic_minority: {
    label: 'Ethnic Minority',
    ej: true,
    title6: true,
    additional: false,
  },
  female: {
    label: 'Female',
    ej: false,
    title6: false,
    additional: true,
  },
  foreign_born: {
    label: 'Foreign-Born',
    ej: false,
    title6: true,
    additional: false,
  },
  lep: {
    label: 'Limited English Proficiency (LEP)',
    ej: false,
    title6: false,
    additional: true,
  },
  low_income: {
    label: 'Low Income',
    ej: true,
    title6: false,
    additional: false,
  },
  older_adults: {
    label: 'Older Adults',
    ej: false,
    title6: false,
    additional: true,
  },
  disabled: {
    label: 'People with Disabilities',
    ej: false,
    title6: false,
    additional: true,
  },

  racial_minority: {
    label: 'Racial Minority',
    ej: true,
    title6: true,
    additional: false,
  },

  youth: {
    label: 'Youth',
    ej: false,
    title6: false,
    additional: true,
  },
  ipd_default: {
    label: 'All Indicators Combined',
    ej: false,
    title6: false,
    additional: false,
  },
} as Record<IndicatorIds, IndicatorInfo>;

export const indicatorAbbreviationsMap = {
  d: 'People with Disabilities',
  em: 'Ethnic Minority',
  f: 'Female',
  fb: 'Foreign-Born',
  le: 'Limited English Proficiency (LEP)',
  li: 'Low Income',
  oa: 'Older Adults',
  rm: 'Racial Minority',
  y: 'Youth',
} as Record<string, IndicatorLabels>;

export const mapOptions: BoundaryTypeLabels[] = ['Census Tracts', 'Municipalities', 'Counties'];

export const boundaryTypeLabelToValue = {
  'Census Tracts': 'tract',
  Municipalities: 'municipality',
  Counties: 'county',
} as Record<BoundaryTypeLabels, BoundaryTypes>;

export const boundaryTypeValueToLabel = {
  tract: 'Census Tracts',
  municipality: 'Municipalities',
  county: 'Counties',
} as Record<BoundaryTypes, BoundaryTypeLabels>;

export const censusVariableMap = {
  B02001_003E: 'rm_blk_est',
  B02001_004E: 'rm_aia_est',
  B02001_005E: 'rm_asn_est',
  B02001_006E: 'rm_hpi_est',
  B02001_007E: 'rm_oth_est',
  B02001_008E: 'rm_two_est',
  B09001_003E: 'y_un3_est',
  B09001_004E: 'y_3to4_est',
  B09001_005E: 'y_5_est',
  B09001_006E: 'y_6to8_est',
  B09001_007E: 'y_9to11_est',
  B09001_008E: 'y_12to14_est',
  B09001_009E: 'y_15to17_est',
  S0101_C01_015E: 'oa_65to69_est',
  S0101_C01_016E: 'oa_70to74_est',
  S0101_C01_017E: 'oa_75to79_est',
  S0101_C01_018E: 'oa_80to84_est',
  S0101_C01_019E: 'oa_ov85_est',
  S1701_C01_038E: 'li_50pl_est',
  S1701_C01_039E: 'li_125pl_est',
  S1701_C01_040E: 'li_150pl_est',
  S1701_C01_041E: 'li_185pl_est',
  S1701_C01_042E: 'li_200pl_est',
  S1810_C02_019E: 'd_hearing_est',
  S1810_C02_029E: 'd_vision_est',
  S1810_C02_039E: 'd_cognitive_est',
  S1810_C02_047E: 'd_ambulatory_est',
  S1810_C02_055E: 'd_self_est',
  S1810_C02_063E: 'd_ind_est',
} as const;

export const emptyCensusBreakdown = Object.fromEntries(
  Object.values(censusVariableMap).map((field) => [field as CensusTranslatedVariables, 0]),
) as CensusBreakdown;

// did not like the plural of the remote source
export const boundaryTypeSourceLayerLookup = {
  municipality: 'municipalities',
  county: 'county',
} as Record<BoundaryTypes, string>;
