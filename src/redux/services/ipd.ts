// Need to use the React-specific entry point to import createApi
import { FetchBaseQueryError, createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { IpdTractData } from '../../types';
import { RootState } from '../store';

// Define a service using a base URL and expected endpoints

function extractFeatureAttributes(data: any) {
  const tracts: IpdTractData[] = [];
  data.features.forEach((feature: { attributes: IpdTractData }) => {
    tracts.push(feature.attributes);
  });
  return tracts;
}

export const ipdApi = createApi({
  reducerPath: 'ipd',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://arcgis.dvrpc.org/portal/rest/services/Demographics/title_vi_indicators_latest/FeatureServer/0/',
  }),
  endpoints: (builder) => ({
    getBoundaryTractData: builder.query<IpdTractData[], string>({
      async queryFn(id, { getState }, _extraOptions, fetchWithBQ) {
        // get a random user
        const state = getState() as RootState;
        const layer = state.data.selectedLayer;
        const query =
          layer === 'municipality'
            ? `query?where='${id}'+in+(mcdgeo1%2C+mcdgeo2%2C+mcdgeo3)&returnGeometry=false&outFields=*&SR=4236&geometryPrecision=9&f=json`
            : `query?where=co_name%3D'${id}'&returnGeometry=false&outFields=*&SR=4236&geometryPrecision=9&f=json`;

        const response = await fetchWithBQ(query);
        const tracts = extractFeatureAttributes(response.data);
        return response.data ? { data: tracts } : { error: response.error as FetchBaseQueryError };
      },
    }),
  }),
});

export const { useGetBoundaryTractDataQuery } = ipdApi;
