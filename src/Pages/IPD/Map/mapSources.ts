import { SourceMap } from '../../../types';

const sources: SourceMap = {
  boundaries: {
    type: 'vector',
    url: 'https://tiles.dvrpc.org/data/census_boundaries_2020.json',
    promoteId: 'geoid',
  },
  title_vi_indicators_latest: {
    type: 'vector',
    url: 'https://tiles.dvrpc.org/data/demographics/title_vi_indicators_latest',
    promoteId: 'geoid',
  },
  // add more sources here
};

export default sources;
