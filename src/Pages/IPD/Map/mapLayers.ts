import { AnyLayer } from 'mapbox-gl';
import { BoundaryTypes, IndicatorIds, LayerMap } from '../../../types';
// default layers - everything that needs to be visible/interactive on load

const ipdScoreFields = {
  disabled: 'd_score',
  ethnic_minority: 'em_score',
  female: 'f_score',
  foreign_born: 'fb_score',
  lep: 'le_score',
  low_income: 'li_score',
  older_adults: 'oa_score',
  poc: 'rm_score',
  youth: 'y_score',
} as Record<IndicatorIds, string>;

function getIpdClassLayer(id: string, field: string, visible: boolean): AnyLayer {
  return {
    id: id,
    type: 'fill',
    source: 'title_vi_indicators_latest',
    'source-layer': 'title_vi_indicators_latest',
    paint: {
      'fill-color': [
        'case',
        ['==', ['get', 'comp_score'], 0],
        '#E0E0E0',
        ['step', ['get', field], '#ffffff', 0, '#ffffcc', 1, '#a1dab4', 2, '#41b6c4', 3, '#2c7fb8', 4, '#253494'],
      ],
      'fill-opacity': ['case', ['has', 'comp_score'], 1, 0],
    },
    layout: {
      visibility: visible ? 'visible' : 'none',
    },
  };
}

function getLayers(initialLayer: BoundaryTypes, initialIndicator: IndicatorIds): LayerMap {
  const layers: LayerMap = {
    ipd_score: {
      id: 'ipd_default',
      type: 'fill',
      source: 'title_vi_indicators_latest',
      'source-layer': 'title_vi_indicators_latest',
      paint: {
        'fill-color': [
          'step',
          ['get', 'comp_score'],
          '#E0E0E0',
          1,
          '#ffffcc',
          9,
          '#ffffd9',
          13,
          '#edf8b1',
          15,
          '#c7e9b4',
          17,
          '#7fcdbb',
          19,
          '#41b6c4',
          21,
          '#1d91c0',
          24,
          '#225ea8',
          27,
          '#253494',
          30,
          '#081d58',
          34,
          '#000000',
        ],
        'fill-opacity': ['case', ['has', 'comp_score'], 1, 0],
      },
      layout: {
        visibility: initialIndicator ? 'none' : 'visible',
      },
    },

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

  Object.entries(ipdScoreFields).forEach(([id, field]) => {
    layers[field] = getIpdClassLayer(id, field, id === initialIndicator);
  });

  layers['tract-fill'] = {
    id: 'tract-fill',
    type: 'fill',
    source: 'title_vi_indicators_latest',
    'source-layer': 'title_vi_indicators_latest',
    paint: {
      'fill-color': '#FFFFFF',
      'fill-opacity': 0.0,
    },
    layout: {
      visibility: initialLayer === 'tract' ? 'visible' : 'none',
    },
    filter: ['>', 'tot_pop', 0],
  };
  layers['tract-outline'] = {
    id: 'tract-outline',
    type: 'line',
    source: 'title_vi_indicators_latest',
    'source-layer': 'title_vi_indicators_latest',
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
    filter: ['>', 'tot_pop', 0],
  };
  layers['tract-click'] = {
    id: 'tract-click',
    type: 'fill',
    source: 'title_vi_indicators_latest',
    'source-layer': 'title_vi_indicators_latest',
    paint: {
      'fill-color': ['case', ['boolean', ['feature-state', 'selected'], false], '#FFFFFF', '#222222'],
      'fill-opacity': ['case', ['boolean', ['feature-state', 'selected'], false], 0.0, 0.4],
    },
    layout: {
      visibility: 'none',
    },
    filter: ['>', 'tot_pop', 0],
  };
  layers['municipality-fill'] = {
    id: 'municipality-fill',
    type: 'fill',
    source: 'boundaries',
    'source-layer': 'muni',
    paint: {
      'fill-color': '#FFFFFF',
      'fill-opacity': 0.0,
    },
    layout: {
      visibility: initialLayer === 'municipality' ? 'visible' : 'none',
    },
    filter: ['==', 'dvrpc_reg', 'y'],
  };
  layers['municipality-outline'] = {
    id: 'municipality-outline',
    type: 'line',
    source: 'boundaries',
    'source-layer': 'muni',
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
    filter: ['==', 'dvrpc_reg', 'y'],
  };
  layers['municipality-click'] = {
    id: 'municipality-click',
    type: 'fill',
    source: 'boundaries',
    'source-layer': 'muni',
    paint: {
      'fill-color': ['case', ['boolean', ['feature-state', 'selected'], false], '#FFFFFF', '#222222'],
      'fill-opacity': ['case', ['boolean', ['feature-state', 'selected'], false], 0.0, 0.4],
    },
    layout: {
      visibility: 'none',
    },
    filter: ['==', 'dvrpc_reg', 'y'],
  };
  layers['county-fill'] = {
    id: 'county-fill',
    type: 'fill',
    source: 'boundaries',
    'source-layer': 'county',
    paint: {
      'fill-color': '#FFFFFF',
      'fill-opacity': 0.0,
    },
    layout: {
      visibility: initialLayer === 'county' ? 'visible' : 'none',
    },
    filter: ['==', 'dvrpc_reg', 'y'],
  };
  layers['county-outline'] = {
    id: 'county-outline',
    type: 'line',
    source: 'boundaries',
    'source-layer': 'county',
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
    filter: ['==', 'dvrpc_reg', 'y'],
  };
  layers['county-click'] = {
    id: 'county-click',
    type: 'fill',
    source: 'boundaries',
    'source-layer': 'county',
    paint: {
      'fill-color': ['case', ['boolean', ['feature-state', 'selected'], false], '#FFFFFF', '#222222'],
      'fill-opacity': ['case', ['boolean', ['feature-state', 'selected'], false], 0.0, 0.4],
    },
    layout: {
      visibility: 'none',
    },
    filter: ['==', 'dvrpc_reg', 'y'],
  };

  return layers;
}

export default getLayers;
