import { SourceMap } from '../../types';

const sources: SourceMap = {
  boundaries: {
    type: 'vector',
    url: 'https://tiles.dvrpc.org/data/dvrpc-municipal1.json',
    promoteId: 'geoid',
  },
  ipd: {
    type: 'geojson',
    data: 'https://arcgis.dvrpc.org/portal/rest/services/Demographics/ipd_2022/FeatureServer/0/query1?where=1%3D1&&outFields=*&SR=4236&geometryPrecision=9&f=geojson',
  },
  // add more sources here
};

export default sources;
