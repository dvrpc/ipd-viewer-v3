import { SourceMap } from '../../../types';

const sources: SourceMap = {
  boundaries: {
    type: 'vector',
    url: 'https://tiles.dvrpc.org/data/dvrpc-municipal.json',
    promoteId: 'geoid',
  },
  ipd: {
    type: 'vector',
    url: 'https://tiles.dvrpc.org/data/ipd.json',
    promoteId: 'geoid20'
  },
  openSpace: {
    type: 'vector',
    url: 'https://tiles.dvrpc.org/data/open-space.json',
    promoteId: 'geoid20'
  },
  // add more sources here
};

export default sources;
