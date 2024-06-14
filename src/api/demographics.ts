import axios, { AxiosResponse } from 'axios';

import { IpdTractData } from '../types';

export async function getIpdTractDataFromWhereClause(clause: string) {
  const tracts: IpdTractData[] = [];
  const queryUrl = `https://arcgis.dvrpc.org/portal/rest/services/Demographics/ipd_2022/FeatureServer/0/query?where=${clause}&returnGeometry=false&outFields=*&SR=4236&geometryPrecision=9&f=json`;

  try {
    const res = await axios.get(queryUrl);

    const data = res.data;

    if (res.status) {
      console.log('Promise resolved and HTTP status is successful');
      data.features.forEach((feature: { attributes: IpdTractData }) => {
        tracts.push(feature.attributes);
      });
      console.log(data);
    } else {
      if (res.status === 404) throw new Error('404, Not found');
      if (res.status === 500) throw new Error('500, internal server error');
      // For any other server error
      throw new Error(res.statusText);
    }
  } catch (err) {
    console.error('Fetch', err);
  }

  return tracts;
}
