import { LayerMap } from '../../../types';

function getLayers(): LayerMap {
  const layers: LayerMap = {
    countyOutline: {
      id: 'county-outline-base',
      type: 'line',
      source: 'boundaries',
      'source-layer': 'county',
      paint: {
        'line-width': 2.5,
        'line-color': '#505a5e',
      },
      filter: ['==', 'dvrpc_reg', 'y'],
    },
    muniOutline: {
      id: 'municipality-outline-base',
      type: 'line',
      source: 'boundaries',
      'source-layer': 'muni',
      paint: {
        'line-width': {
          base: 9,
          stops: [
            [8, 1],
            [12, 3],
            [13, 5],
          ],
        },
        'line-color': '#4a5c64',
      },
      filter: ['==', 'dvrpc_reg', 'y'],
    },
  };

  layers['lep-population'] = {
    id: 'lep-population',
    type: 'fill',
    source: 'lep-tract',
    'source-layer': 'limitedenglishproficiency',
    paint: {
      'fill-color': ['step', ['get', 'tt_pop_lep_e'], '#CDE0CA', 100, '#82B6BC', 300, '#4B7E98'],
    },
  };

  layers['most-common-language'] = {
    id: 'most-common-language',
    type: 'fill',
    source: 'lep-tract',
    'source-layer': 'limitedenglishproficiency',
    paint: {
      'fill-color': [
        'match',
        ['get', 'top_lep_la'],
        'spanish',
        '#4F58E3', // Spanish
        'chinese_mandarin_cantonese',
        '#8400A8', // Chinese
        'vietnamese',
        '#38A800', // Vietnamese
        'russian_polish_or_other_slavic',
        '#E60000', // Russian
        'korean',
        '#FFAA00', // Korean
        '#CCCCCC', // Default/Other
      ],
      'fill-opacity': ['step', ['get', 'tt_pop_lep_e'], 0.5, 100, 0.7, 300, 0.9],
    },
    layout: {
      visibility: 'none',
    },
  };

  layers['spanish-threshold'] = {
    id: 'spanish-threshold',
    type: 'fill',
    source: 'lep-puma',
    'source-layer': 'limitedenglishproficiencypuma',
    paint: {
      'fill-color': '#4F58E3',
      'fill-opacity': [
        'case',
        ['==', ['get', 'splime_5p'], 1],
        0.6,
        ['case', ['>=', ['get', 'spanish_lim'], 1000], 0.6, 0.0],
      ],
    },
    layout: {
      visibility: 'none',
    },
  };

  layers['chinese-threshold'] = {
    id: 'chinese-threshold',
    type: 'fill',
    source: 'lep-puma',
    'source-layer': 'limitedenglishproficiencypuma',
    paint: {
      'fill-color': '#8400A8',
      'fill-opacity': [
        'case',
        ['==', ['get', 'chlime_5p'], 1],
        0.6,
        ['case', ['>=', ['get', 'chinese_mandarin_cantonese_lim'], 1000], 0.6, 0.0],
      ],
    },
    layout: {
      visibility: 'none',
    },
  };
  layers['vietnamese-threshold'] = {
    id: 'vietnamese-threshold',
    type: 'fill',
    source: 'lep-puma',
    'source-layer': 'limitedenglishproficiencypuma',
    paint: {
      'fill-color': '#38A800',
      'fill-opacity': [
        'case',
        ['==', ['get', 'vilime_5p'], 1],
        0.6,
        ['case', ['>=', ['get', 'vietnamese_lim'], 1000], 0.6, 0.0],
      ],
    },
    layout: {
      visibility: 'none',
    },
  };
  layers['russian-threshold'] = {
    id: 'russian-threshold',
    type: 'fill',
    source: 'lep-puma',
    'source-layer': 'limitedenglishproficiencypuma',
    paint: {
      'fill-color': '#E60000',
      'fill-opacity': [
        'case',
        ['==', ['get', 'rulime_5p'], 1],
        0.6,
        ['case', ['>=', ['get', 'russian_polish_or_other_slavic_languages_lim'], 1000], 0.6, 0.0],
      ],
    },
    layout: {
      visibility: 'none',
    },
  };
  layers['korean-threshold'] = {
    id: 'korean-threshold',
    type: 'fill',
    source: 'lep-puma',
    'source-layer': 'limitedenglishproficiencypuma',
    paint: {
      'fill-color': '#FFAA00',
      'fill-opacity': [
        'case',
        ['==', ['get', 'kolime_5p'], 1],
        0.6,
        ['case', ['>=', ['get', 'korean_lim'], 1000], 0.6, 0.0],
      ],
    },
    layout: {
      visibility: 'none',
    },
  };
  layers['tract-fill'] = {
    id: 'tract-fill',
    type: 'fill',
    source: 'lep-tract',
    'source-layer': 'limitedenglishproficiency',
    paint: {
      'fill-color': '#FFFFFF',
      'fill-opacity': 0.0,
    },
  };
  layers['tract-outline'] = {
    id: 'tract-outline',
    type: 'line',
    source: 'lep-tract',
    'source-layer': 'limitedenglishproficiency',
    paint: {
      'line-color': '#ff0000',
      'line-width': [
        'case',
        ['boolean', ['feature-state', 'hover'], false],
        3,
        ['boolean', ['feature-state', 'selected'], false],
        3,
        0, //else
      ],
    },
  };
  layers['tract-click'] = {
    id: 'tract-click',
    type: 'fill',
    source: 'lep-tract',
    'source-layer': 'limitedenglishproficiency',
    paint: {
      'fill-color': ['case', ['boolean', ['feature-state', 'selected'], false], '#FFFFFF', '#222222'],
      'fill-opacity': ['case', ['boolean', ['feature-state', 'selected'], false], 0.0, 0.4],
    },
    layout: {
      visibility: 'none',
    },
  };

  layers['puma-fill'] = {
    id: 'puma-fill',
    type: 'fill',
    source: 'lep-puma',
    'source-layer': 'limitedenglishproficiencypuma',
    paint: {
      'fill-color': '#FFFFFF',
      'fill-opacity': 0.0,
    },
    layout: {
      visibility: 'none',
    },
  };
  layers['puma-outline'] = {
    id: 'puma-outline',
    type: 'line',
    source: 'lep-puma',
    'source-layer': 'limitedenglishproficiencypuma',
    paint: {
      'line-color': '#ff0000',
      'line-width': [
        'case',
        ['boolean', ['feature-state', 'hover'], false],
        3,
        ['boolean', ['feature-state', 'selected'], false],
        3,
        0, //else
      ],
    },
    layout: {
      visibility: 'none',
    },
  };
  layers['puma-click'] = {
    id: 'puma-click',
    type: 'fill',
    source: 'lep-puma',
    'source-layer': 'limitedenglishproficiencypuma',
    paint: {
      'fill-color': ['case', ['boolean', ['feature-state', 'selected'], false], '#FFFFFF', '#222222'],
      'fill-opacity': ['case', ['boolean', ['feature-state', 'selected'], false], 0.0, 0.4],
    },
    layout: {
      visibility: 'none',
    },
  };

  return layers;
}

export default getLayers;
