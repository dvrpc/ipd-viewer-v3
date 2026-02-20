import { SourceMap } from '../../../types';

const sources: SourceMap = {
  boundaries: {
    type: 'vector',
    url: 'https://tiles.dvrpc.org/data/census_boundaries_2020.json',
    promoteId: 'geoid',
  },
  'lep-tract': {
    type: 'vector',
    url: 'https://tiles.dvrpc.org/data/demographics/limitedenglishproficiency',
  },
  'lep-puma': {
    type: 'vector',
    url: 'https://tiles.dvrpc.org/data/demographics/limitedenglishproficiencypuma',
  },
  // add more sources here
};

export default sources;
