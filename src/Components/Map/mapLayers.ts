import { LayerMap } from '../../types';
// default layers - everything that needs to be visible/interactive on load

const ipdScoreFields = [
    "d_score",
    "em_score",
    "f_score",
    "fb_score",
    "le_score",
    "li_score",
    "oa_score",
    "rm_score",
    "y_score"
]

function getIpdClassLayer(field: string) {
    return {
        'id': field,
        'type': 'fill',
        'source': 'ipd',
        'paint': {
            'fill-color': [
                'step',
                ['get', field],
                "#ffffcc",
                0,
                "#a1dab4",
                1,
                "#41b6c4",
                2,
                "#2c7fb8",
                3,
                "#253494",
                4,
                "#000000",
            ],
            "fill-opacity": 0.8,
        }
    }
}

const layers: LayerMap = {
    "ipd_score": {
        'id': 'ipd_score',
        'type': 'fill',
        'source': 'ipd',
        'paint': {
            'fill-color': [
                'step',
                ['get', 'ipd_score'],
                "#ffffff",
                1,
                "#ffffcc",
                9,
                "#ffffd9",
                13,
                "#edf8b1",
                15,
                "#c7e9b4",
                17,
                "#7fcdbb",
                19,
                "#41b6c4",
                21,
                "#1d91c0",
                24,
                "#225ea8",
                27,
                "#253494",
                30,
                "#081d58",
                34,
                "#000000"
            ],
            "fill-opacity": 0.8,
        }
    },
    ipdFill: {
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
    },
    ipdClick: {
        'id': 'ipd-click',
        'type': 'fill',
        'source': 'ipd',
        'layout': {},
        'paint': {
            'fill-color': '#e2eb32',
            'fill-outline-color': '#FF0000'
        },
        "filter": ["==", "geoid", ''],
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
    },

    // add additional layers here
};

export default layers;
