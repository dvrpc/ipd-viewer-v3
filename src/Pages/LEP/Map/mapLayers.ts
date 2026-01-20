import { BoundaryTypes, LayerMap } from '../../../types';
// default layers - everything that needs to be visible/interactive on load



function getLayers(initialLayer: BoundaryTypes): LayerMap {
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
  layers['tract-fill'] = {
    id: 'tract-fill',
    type: 'fill',
    source: 'ipd',
    'source-layer': 'ipd',
    paint: {
      'fill-color': '#FFFFFF',
      'fill-opacity': 0.0,
    },
    layout: {
      visibility: initialLayer === 'tract' ? 'visible' : 'none',
    },
    filter: ['>', 'tot_pp', 0],
  };
  layers['tract-outline'] = {
    id: 'tract-outline',
    type: 'line',
    source: 'ipd',
    'source-layer': 'ipd',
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
    filter: ['>', 'tot_pp', 0],
  };
  layers['tract-click'] = {
    id: 'tract-click',
    type: 'fill',
    source: 'ipd',
    'source-layer': 'ipd',
    paint: {
      'fill-color': ['case', ['boolean', ['feature-state', 'selected'], false], '#FFFFFF', '#222222'],
      'fill-opacity': ['case', ['boolean', ['feature-state', 'selected'], false], 0.0, 0.4],
    },
    layout: {
      visibility: 'none',
    },
    filter: ['>', 'tot_pp', 0],
  };
  return layers;
}

export default getLayers;
