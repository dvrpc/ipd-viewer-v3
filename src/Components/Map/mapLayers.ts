import { AnyLayer } from 'mapbox-gl';
import { LayerMap } from '../../types';
// default layers - everything that needs to be visible/interactive on load

const ipdScoreFields = {
    'disabled': 'd_score',
    'ethnic_minority': 'em_score',
    'female': 'f_score',
    'foreign_born': 'fb_score',
    'lep': 'le_score',
    'low_income': 'li_score',
    'older_adults': 'oa_score',
    'racial_minority': 'rm_score',
    'youth': 'y_score'
};

function getIpdClassLayer(id: string, field: string): AnyLayer {
    return {
        id: id,
        type: 'fill',
        source: 'ipd',
        paint: {
            'fill-color': [
                'case',
                ['==', ['get', 'ipd_score'], 0],
                "#E0E0E0",
                [
                    'step',
                    ['get', field],
                    '#ffffff',
                    0,
                    '#ffffcc',
                    1,
                    '#a1dab4',
                    2,
                    '#41b6c4',
                    3,
                    '#2c7fb8',
                    4,
                    '#253494'
                ]
            ],
            'fill-opacity': 0.8
        },
        layout: {
            visibility: 'none'
        }
    };
}

function getLayers(): LayerMap {
    const layers: LayerMap = {
        ipd_score: {
            id: 'ipd_default',
            type: 'fill',
            source: 'ipd',
            paint: {
                'fill-color': [
                    'step',
                    ['get', 'ipd_score'],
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
                    '#000000'
                ],
                'fill-opacity': 0.8
            }
        },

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
        }
    };

    Object.entries(ipdScoreFields).forEach(([id, field]) => {
        layers[field] = getIpdClassLayer(id, field);
    });

    layers['ipd-fill'] = {
        id: 'ipd-fill',
        type: 'fill',
        source: 'ipd',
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

    }
    layers['ipd-click'] = {

        id: 'ipd-click',
        type: 'fill',
        source: 'ipd',
        paint: {
            'fill-color': [
                'case',
                ['boolean', ['feature-state', 'selected'], false],
                '#e2eb32',
                '#FFFFFF'
            ],
            'fill-opacity': [
                'case',
                ['boolean', ['feature-state', 'selected'], false],
                0.8,
                0.0
            ],
            'fill-outline-color': [
                'case',
                ['boolean', ['feature-state', 'selected'], false],
                '#FF0000',
                '#FFFFFF'
            ]
        },
        // filter: ['==', 'geoid', '']
    }
    layers['municipality-fill'] = {
        id: 'municipality-fill',
        type: 'fill',
        source: 'boundaries',
        "source-layer": 'municipalities',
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
        },
        layout: {
            visibility: 'none'
        }
    },
        layers['municipality-click'] = {
            id: 'municipality-click',
            type: 'fill',
            source: 'boundaries',
            "source-layer": 'municipalities',
            paint: {
                'fill-color': [
                    'case',
                    ['boolean', ['feature-state', 'selected'], false],
                    '#e2eb32',
                    '#FFFFFF'
                ],
                'fill-opacity': [
                    'case',
                    ['boolean', ['feature-state', 'selected'], false],
                    0.8,
                    0.0
                ],
                'fill-outline-color': [
                    'case',
                    ['boolean', ['feature-state', 'selected'], false],
                    '#FF0000',
                    '#FFFFFF'
                ]
            },
            layout: {
                visibility: 'none'
            }
        },
        layers['county-fill'] = {
            id: 'county-fill',
            type: 'fill',
            source: 'boundaries',
            "source-layer": 'county',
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
            },
            layout: {
                visibility: 'none'
            }
        },
        layers['county-click'] = {
            id: 'county-click',
            type: 'fill',
            source: 'boundaries',
            "source-layer": 'county',
            paint: {
                'fill-color': [
                    'case',
                    ['boolean', ['feature-state', 'selected'], false],
                    '#e2eb32',
                    '#FFFFFF'
                ],
                'fill-opacity': [
                    'case',
                    ['boolean', ['feature-state', 'selected'], false],
                    0.8,
                    0.0
                ],
                'fill-outline-color': [
                    'case',
                    ['boolean', ['feature-state', 'selected'], false],
                    '#FF0000',
                    '#FFFFFF'
                ]
            },
            layout: {
                visibility: 'none'
            }
        }


    return layers;
}

export default getLayers;
