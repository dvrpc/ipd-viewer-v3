import { LayerMap } from '../../types';
// default layers - everything that needs to be visible/interactive on load
const layers: LayerMap = {

    countyOutline: {
        id: 'county-outline',
        type: 'line',
        source: 'boundaries',
        'source-layer': 'county',
        paint: {
            'line-width': 2.5,
            'line-color': '#505a5e'
        },
        filter: ['==', 'dvrpc', 'Yes']
    },
    muniOutline: {
        id: 'municipality-outline',
        type: 'line',
        source: 'boundaries',
        'source-layer': 'municipalities',
        paint: {
            'line-width': {
                base: 9,
                stops: [
                    [8, 1],
                    [12, 3],
                    [13, 5]
                ]
            },
            'line-color': '#4a5c64'
        }
    },
    tractOutline: {
        id: 'tract-fill',
        type: 'fill',
        source: 'boundaries',
        'source-layer': 'tracts',
        paint: {
            'fill-color': [
                'case',
                ['boolean', ['feature-state', 'hover'], false],
                '#e2eb32',
                '#FFFFFF'
            ],
            'fill-opacity': [
                'case',
                ['boolean', ['feature-state', 'hover'], false],
                0.8,
                0.0
            ],
            'fill-outline-color': [
                'case',
                ['boolean', ['feature-state', 'hover'], false],
                '#FF0000',
                '#FFFFFF'
            ]
        }
    },
    tractClick: {
        'id': 'tract-click',
        'type': 'fill',
        'source': 'boundaries',
        'source-layer': 'tracts',
        'layout': {}, 
        'paint': {
            'fill-color': '#e2eb32',
            'fill-outline-color': '#FF0000'
        },
        "filter": ["==", "geoid", ''],
    }
    // add additional layers here
};

export default layers;
