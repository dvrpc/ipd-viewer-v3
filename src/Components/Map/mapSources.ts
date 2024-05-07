import { SourceMap } from '../../types';

const sources: SourceMap = {
    boundaries: {
        type: 'vector',
        url: 'https://tiles.dvrpc.org/data/dvrpc-municipal.json',
        promoteId: 'geoid'
    }
    // add more sources here
};

export default sources;
