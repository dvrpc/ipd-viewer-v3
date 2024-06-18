import axios, { AxiosResponse } from 'axios';
import { censusVariableMap, emptyCensusBreakdown } from '../consts';
import { CensusTranslatedVariables, CensusVariables } from '../types';

const apiKey = import.meta.env.VITE_CENSUS_API_KEY;

const censusVariables = Object.keys(censusVariableMap);

async function getCensusVariables(commaSeperatedVariables: string, geoid: string, isSubject = false) {
  const queryUrl = `https://api.census.gov/data/2022/acs/acs5${isSubject ? '/subject' : ''}?get=${commaSeperatedVariables}&ucgid=1400000US${geoid}&key=${apiKey}`;

  try {
    const res: AxiosResponse = await axios.get(queryUrl);
    const data: string[][] = res.data;

    if (res.status === 200) {
      console.log('Promise resolved and HTTP status is successful');
      return data;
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

export async function getCensusBreakdown(geoid: string) {
  const commaSeperatedStandardVariables = censusVariables.filter((v) => v.charAt(0) !== 'S').join(',');
  const commaSeperatedSubjectVariables = censusVariables.filter((v) => v.charAt(0) === 'S').join(',');

  const standardData = await getCensusVariables(commaSeperatedStandardVariables, geoid);
  const subjectData = await getCensusVariables(commaSeperatedSubjectVariables, geoid, true);

  if (!standardData || !subjectData) return;

  const variables = standardData[0]
    .splice(0, standardData[0].length - 1)
    .concat(subjectData[0].splice(0, subjectData[0].length - 1)) as CensusVariables[];
  const values = standardData[1]
    .splice(0, standardData[1].length - 1)
    .concat(subjectData[1].splice(0, subjectData[1].length - 1));

  const dict = { ...emptyCensusBreakdown };

  variables.forEach((el, i) => (dict[censusVariableMap[el]] = parseInt(values[i])));
  return dict;
}
