import { AnyLayer, MapMouseEvent, MapboxGeoJSONFeature, EventData, AnySourceData } from 'mapbox-gl';
import { censusVariableMap } from './consts';

export type SidebarOptions = '' | 'Filters' | 'Map Options';
export type IndicatorLabels =
  | 'All Indicators Combined'
  | 'Youth'
  | 'Older Adults'
  | 'Female'
  | 'People of Color'
  | 'Ethnic Minority'
  | 'Foreign-Born'
  | 'Limited English Proficiency (LEP)'
  | 'People with Disabilities'
  | 'Low Income';
export type IndicatorIds =
  | ''
  | 'ipd_default'
  | 'youth'
  | 'older_adults'
  | 'female'
  | 'poc'
  | 'ethnic_minority'
  | 'foreign_born'
  | 'lep'
  | 'disabled'
  | 'low_income';

export type LayerOptions = 'tract-fill' | 'municipality-fill' | 'county-fill';
export type BoundaryTypes = 'tract' | 'municipality' | 'county';

export interface IndicatorInfo {
  label: IndicatorLabels;
  ej: boolean;
  title6: boolean;
  additional: boolean;
}
export type BoundaryTypeLabels = 'Census Tracts' | 'Municipalities' | 'Counties';

export interface SourceMap {
  [key: string]: AnySourceData;
}

export interface LayerMap {
  [key: string]: AnyLayer;
}

export type Classifier = 'Well Below Average' | 'Below Average' | 'Average' | 'Above Average' | 'Well Above Average';

export type MouseEvent = MapMouseEvent & {
  features?: MapboxGeoJSONFeature[];
} & EventData;

export interface BoundaryData {
  geoid: string;
  namelsad: string;
}
export interface IpdTractData {
  objectId: number;
  year: string;
  geoid: string;
  statefp: string;
  county_fips: string;
  tractce: string;
  name: string;
  namelsad: string;
  d_class: string;
  d_est: string;
  d_est_moe: string;
  d_pct: string;
  d_pct_moe: string;
  d_pctile: string;
  d_score: string;
  em_class: string;
  em_est: string;
  em_est_moe: string;
  em_pct: string;
  em_pct_moe: string;
  em_pctile: string;
  em_score: string;
  f_class: string;
  f_est: string;
  f_est_moe: string;
  f_pct: string;
  f_pct_moe: string;
  f_pctile: string;
  f_score: string;
  fb_class: string;
  fb_est: string;
  fb_est_moe: string;
  fb_pct: string;
  fb_pct_moe: string;
  fb_pctile: string;
  fb_score: string;
  le_class: string;
  le_est: string;
  le_est_moe: string;
  le_pct: string;
  le_pct_moe: string;
  le_pctile: string;
  le_score: string;
  li_class: string;
  li_est: string;
  li_est_moe: string;
  li_pct: string;
  li_pct_moe: string;
  li_pctile: string;
  li_score: string;
  oa_class: string;
  oa_est: string;
  oa_est_moe: string;
  oa_pct: string;
  oa_pct_moe: string;
  oa_pctile: string;
  oa_score: string;
  rm_class: string;
  rm_est: string;
  rm_est_moe: string;
  rm_pct: string;
  rm_pct_moe: string;
  rm_pctile: string;
  rm_score: string;
  tot_pop: string;
  tot_pop_moe: string;
  y_class: string;
  y_est: string;
  y_est_moe: string;
  y_pct: string;
  y_pct_moe: string;
  y_pctile: string;
  y_score: string;
  t6_score: string;
  comp_score: string;
  mun1: string;
  mun2: string;
  mun3: string;
  mcdgeo1: string;
  mcdgeo2: string;
  mcdgeo3: string;
  co_name: string;
  state: string;
  Shape__Area: number;
  Shape__Length: number;
  total_pop?: number;
}

export type CensusBreakdown = Record<CensusTranslatedVariables, number>;

export interface IndicatorPercentages {
  d_pct: number;
  em_pct: number;
  f_pct: number;
  fb_pct: number;
  le_pct: number;
  li_pct: number;
  oa_pct: number;
  rm_pct: number;
  y_pct: number;
}

export interface IpdTractMap {
  [key: string]: IpdTractData;
}

export interface MeansByCounty {
  [key: string]: IndicatorPercentages;
}

export interface SummaryByIndicator {
  [key: string]: IndicatorPercentages;
}

export interface IpdMinMax {
  [key: string]: {
    min: number;
    max: number;
  };
}

export interface CentroidList {
  [key: string]: {
    name: string;
    co_name?: string;
    coords: number[];
  };
}

export interface UrlParams {
  lat?: string;
  lng?: string;
  layer?: string;
  id?: string;
  indicator?: string;
}

export type CensusVariables = keyof typeof censusVariableMap;
export type CensusTranslatedVariables = (typeof censusVariableMap)[CensusVariables];

export type Entries<T> = {
  [K in keyof T]: [key: K, value: T[K]];
}[keyof T][];

export interface RadioOption {
  value: string;
  label: string;
}
