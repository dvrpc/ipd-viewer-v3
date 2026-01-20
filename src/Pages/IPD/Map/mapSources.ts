import { SourceMap } from '../../../types';

const sources: SourceMap = {
  boundaries: {
    type: 'vector',
    url: 'https://tiles.dvrpc.org/data/census_boundaries_2020.json',
    promoteId: 'geoid',
  },
  ipd: {
    type: 'vector',
    url: 'https://tiles.dvrpc.org/data/ipd.json',
    promoteId: 'geoid20',
  },
  // add more sources here
};

export default sources;
