// Need to use the React-specific entry point to import createApi
import { FetchBaseQueryError, createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { IpdTractData } from '../../types';

// Define a service using a base URL and expected endpoints

function extractFeatureAttributes(data: any) {
  const tracts: IpdTractData[] = [];
  data.features.forEach((feature: { attributes: IpdTractData }) => {
    tracts.push(feature.attributes);
  });
  return tracts;
}

export const ipdApi = createApi({
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://arcgis.dvrpc.org/portal/rest/services/Demographics/ipd_2022/FeatureServer/0/',
  }),
  endpoints: (builder) => ({
    getMunicipalityTractData: builder.query<IpdTractData[], string>({
      async queryFn(mcd_geoid, _queryApi, _extraOptions, fetchWithBQ) {
        // get a random user
        const response = await fetchWithBQ(
          `query?where='${mcd_geoid}'+in+(mcdgeo1%2C+mcdgeo2%2C+mcdgeo3)&returnGeometry=false&outFields=*&SR=4236&geometryPrecision=9&f=json`,
        );
        const tracts = extractFeatureAttributes(response.data);
        return response.data ? { data: tracts } : { error: response.error as FetchBaseQueryError };
      },
    }),
    getCountyTractData: builder.query<IpdTractData[], string>({
      async queryFn(county, _queryApi, _extraOptions, fetchWithBQ) {
        // get a random user
        const response = await fetchWithBQ(
          `query?where=co_name%3D'${county}'&returnGeometry=false&outFields=*&SR=4236&geometryPrecision=9&f=json`,
        );
        const tracts = extractFeatureAttributes(response.data);
        return response.data ? { data: tracts } : { error: response.error as FetchBaseQueryError };
      },
    }),
  }),
});

export const { useGetMunicipalityTractDataQuery, useGetCountyTractDataQuery } = ipdApi;
