import axios, { AxiosResponse } from 'axios';
import { censusVariableMap, emptyCensusBreakdown } from '../consts';
import { CensusTranslatedVariables, CensusVariables } from '../types';

const apiKey = import.meta.env.VITE_CENSUS_API_KEY;

const censusVariables = Object.keys(censusVariableMap)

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

      const dict = { ...emptyCensusBreakdown };

      censusVariables.forEach((el, i) => (dict[censusVariableMap[el]] = parseInt(censusValues[i])));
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
