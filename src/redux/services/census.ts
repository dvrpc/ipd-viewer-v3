import { FetchBaseQueryError, createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { censusVariableMap, emptyCensusBreakdown } from '../../consts';
import { CensusBreakdown, CensusVariables } from '../../types';

const apiKey = import.meta.env.VITE_CENSUS_API_KEY;
const censusVariables = Object.keys(censusVariableMap);

const commaSeperatedStandardVariables = censusVariables.filter((v) => v.charAt(0) !== 'S').join(',');
const commaSeperatedSubjectVariables = censusVariables.filter((v) => v.charAt(0) === 'S').join(',');

function combineCensusVariables(standardData: string[][], subjectData: string[][]) {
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

// Define a service using a base URL and expected endpoints
export const censusApi = createApi({
  reducerPath: 'census',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://api.census.gov/data/2023/acs/acs5' }),
  endpoints: (build) => ({
    getCensusData: build.query<CensusBreakdown, string>({
      async queryFn(geoid, _queryApi, _extraOptions, fetchWithBQ) {
        // get a random user
        const standardDataResponse = await fetchWithBQ(
          `?get=${commaSeperatedStandardVariables}&ucgid=1400000US${geoid}&key=${apiKey}`,
        );
        if (standardDataResponse.error) return { error: standardDataResponse.error as FetchBaseQueryError };
        const standardData = standardDataResponse.data as string[][];

        const subjectDataResponse = await fetchWithBQ(
          `/subject?get=${commaSeperatedSubjectVariables}&ucgid=1400000US${geoid}&key=${apiKey}`,
        );
        const subjectData = subjectDataResponse.data as string[][];
        const combinedCensusVariables = combineCensusVariables(standardData, subjectData);

        return subjectDataResponse.data
          ? { data: combinedCensusVariables }
          : { error: subjectDataResponse.error as FetchBaseQueryError };
      },
    }),
  }),
});

export const { useGetCensusDataQuery } = censusApi;
