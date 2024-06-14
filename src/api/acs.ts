import axios, { AxiosResponse } from 'axios';
import { CensusVariableMap, emptyCensusBreakdown } from '../consts';
import { CensusTranslatedVariables, CensusVariables } from '../types';

const apiKey = import.meta.env.VITE_CENSUS_API_KEY;

const censusVariables = [
  'B02001_003E', // Black or African American alone
  'B02001_004E', // American Indian and Alaska Native alone
  'B02001_005E', // Asian alone
  'B02001_006E', // Native Hawaiian and Other Pacific Islander alone
  'B02001_007E', // Some other race alone
  'B02001_008E', // Two or more races
];

export async function getCensusBreakdown(geoid: string) {
  const commaSeperatedVariables = censusVariables.join(',');
  const queryUrl = `https://api.census.gov/data/2022/acs/acs5?get=${commaSeperatedVariables}&ucgid=1400000US${geoid}&key=${apiKey}`;

  try {
    const res: AxiosResponse = await axios.get(queryUrl);

    const data: string[][] = res.data;

    if (res.status === 200) {
      console.log('Promise resolved and HTTP status is successful');
      const censusVariables = data[0].splice(0, data[0].length - 1) as CensusVariables[];
      const censusValues = data[1].splice(0, data[1].length - 1);

      const dict = emptyCensusBreakdown;

      censusVariables.forEach((el, i) => (dict[CensusVariableMap[el]] = parseInt(censusValues[i])));
      return dict;
    } else {
      if (res.status === 404) throw new Error('404, Not found');
      if (res.status === 500) throw new Error('500, internal server error');
      // For any other server error
      throw new Error(res.statusText);
    }
  } catch (err) {
    console.error('Fetch', err);
  }
}
