export const filterOptions = [
  { id: 'lep-population', label: 'LEP Population per Census Tract' },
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
