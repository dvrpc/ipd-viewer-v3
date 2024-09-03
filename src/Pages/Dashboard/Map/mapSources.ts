import { SourceMap } from '../../../types';

const sources: SourceMap = {
  boundaries: {
    type: 'vector',
    url: 'https://tiles.dvrpc.org/data/dvrpc-municipal.json',
    promoteId: 'geoid',
  },
  ipd: {
    type: 'geojson',
    data: 'https://arcgis.dvrpc.org/portal/rest/services/Demographics/ipd_2022/FeatureServer/0/query?where=1%3D1&&outFields=*&SR=4236&geometryPrecision=9&f=geojson',
    promoteId: 'geoid20'
  },
  // add more sources here
};

export default sources;
