export const filterOptions = [
  { id: 'lep-population', label: 'LEP population per Census Tract' },
  { id: 'spanish-threshold', label: 'Spanish Speaking Threshold' },
  { id: 'chinese-threshold', label: 'Chinese Speaking Threshold' },
  { id: 'vietnamese-threshold', label: 'Vietnamese Speaking Threshold' },
  { id: 'russian-threshold', label: 'Russian Speaking Threshold' },
  { id: 'korean-threshold', label: 'Korean Speaking Threshold' },
  { id: 'most-common-language', label: 'Most Common LEP Language Spoken Group' },
];

export const layerBoundaryTypeMap = {
  'lep-population': 'tract',
  'spanish-threshold': 'puma',
  'chinese-threshold': 'puma',
  'vietnamese-threshold': 'puma',
  'russian-threshold': 'puma',
  'korean-threshold': 'puma',
  'most-common-language': 'tract',
};

export const layerDescriptions = {
  'lep-population': 'This layer shows the number of Limited English Speakers per census tract.',
  'spanish-threshold':
    'This layer highlights in blue the Public Use Microdata Areas (PUMA) that meet the U.S. DOT threshold of 1,000 people or 5% (whichever is less) of the population for Spanish speaking LEP persons.',
  'chinese-threshold':
    'This layer highlights in purple the Public Use Microdata Areas (PUMA) that meet the U.S. DOT threshold of 1,000 people or 5% (whichever is less) of the population for Chinese speaking LEP persons.',
  'vietnamese-threshold':
    'This layer highlights in green the Public Use Microdata Areas (PUMA) that meet the U.S. DOT threshold of 1,000 people or 5% (whichever is less) of the population for Vietnamese speaking LEP persons. ',
  'russian-threshold':
    'This layer highlights in red the Public Use Microdata Areas (PUMA) that meet the U.S. DOT threshold of 1,000 people or 5% (whichever is less) of the population for Russian speaking LEP persons.',
  'korean-threshold':
    'This layer highlights in orange the Public Use Microdata Areas (PUMA) that meet the U.S. DOT threshold of 1,000 people or 5% (whichever is less) of the population for Korean speaking LEP persons.',
  'most-common-language':
    'This layer shows shows the number of Limited English Speakers per census tract by the most common LEP Language Spoken.',
};

export const variableLabelMap: Record<string, string> = {
  arabic: 'Arabic speaking population',
  arabic_w: 'Arabic speaking population, speaking English "very well"',
  arabic_lim: 'Arabic speaking LEP population',
  arlime_5p: 'Arabic LEP threshold',
  chinese_mandarin_cantonese: 'Chinese speaking population',
  chinese_mandarin_cantonese_w: 'Chinese speaking population, speaking English "very well"',
  chinese_mandarin_cantonese_lim: 'Chinese speaking LEP population',
  chlime_5p: 'Chinese LEP threshold',
  french_haitian_or_cajun: 'French Haitian or Cajun speaking population',
  french_haitian_or_cajun_w: 'French Haitian or Cajun speaking population, speaking English "very well"',
  french_haitian_or_cajun_lim: 'French Haitian or Cajun speaking LEP population',
  frlime_5p: 'French Haitian or Cajun LEP threshold',
  korean: 'Korean speaking population',
  korean_w: 'Korean speaking population, speaking English "very well"',
  korean_lim: 'Korean speaking LEP population',
  kolime_5p: 'Korean LEP threshold',
  russian_polish_or_other_slavic_languages: 'Russian, Polish or Other Slavic Languages speaking population',
  russian_polish_or_other_slavic_languages_w:
    'Russian, Polish or Other Slavic Languages speaking population, speaking English "very well"',
  russian_polish_or_other_slavic_languages_lim: 'Russian, Polish or Other Slavic Languages speaking LEP population',
  rulime_5p: 'Russian LEP threshold',
  spanish: 'Spanish speaking population',
  spanish_w: 'Spanish speaking population, speaking English "very well"',
  spanish_lim: 'Spanish speaking LEP population',
  splime_5p: 'Spanish LEP threshold',
  tagalog_filipino: 'Tagalog speaking population',
  tagalog_filipino_w: 'Tagalog speaking population, speaking English "very well"',
  tagalog_filipino_lim: 'Tagalog speaking LEP population',
  talime_5p: 'Tagalog Filipino LEP threshold',
  vietnamese: 'Vietnamese speaking population',
  vietnamese_w: 'Vietnamese speaking population, speaking English "very well"',
  vietnamese_lim: 'Vietnamese speaking LEP population',
  vilime_5p: 'Vietnamese LEP threshold',
  other_and_unspecified_languages: 'Unspecified Language speaking population',
  other_and_unspecified_languages_w: 'Unspecified Language speaking population, speaking English "very well"',
  other_and_unspecified_languages_lim: 'Unspecified Language speaking LEP population',
  other_asian_and_pacific_island_languages: 'Asian and Pacific Island Languages speaking population',
  other_asian_and_pacific_island_languages_w:
    'Asian and Pacific Island Languages speaking population, speaking English "very well"',
  other_asian_and_pacific_island_languages_lim: 'Asian and Pacific Island Languages speaking LEP population',
  palime_5p: 'Other Asian and Pacific Island Languages LEP threshold',
  other_indo_european_languages: 'Indo-European Languages speaking population',
  other_indo_european_languages_w: 'Indo-European Languages speaking population, speaking English "very well"',
  other_indo_european_languages_lim: 'Indo-European Languages speaking LEP population',
  inlime_5p: 'Indo-European Languages LEP threshold',
  german_or_other_west_germanic_languages: 'German speaking population',
  german_or_other_west_germanic_languages_w: 'German speaking population, speaking English "very well"',
  german_or_other_west_germanic_languages_lim: 'German speaking LEP population',
  gelime_5p: 'German LEP threshold',
  geography: 'GEOID',
  tract: 'Census Tract ID',
  top_lep_la: 'Most common LEP language spoken',
  state: 'State',
  speak_only_english: 'Population that speaks only English',
  tt_pop_lep_e: 'Total LEP population',
  max_lim: 'Highest LEP language spoken population',
  estimatetotal: 'Total population',
  public_use_microdata_area: 'Public Use Microdata Area (PUMA)',
};

export const excludedVariables = new Set(['Shape__Area', 'Shape__Length', 'objectid']);
