import { getIpdTractDataFromWhereClause } from '../../api/demographics';
import { createSearchParams } from 'react-router-dom';

export async function getMunicipalityTractData(mcd_geoid: string) {
  const clause = `'${mcd_geoid}'+in+(mcdgeo1%2C+mcdgeo2%2C+mcdgeo3)`;
  return getIpdTractDataFromWhereClause(clause);
}

export async function getCountyTractData(county: string) {
  const clause = `co_name%3D'${county}'`;
  return getIpdTractDataFromWhereClause(clause);
}

export async function getTractDataFromId(objectId: string) {
  const clause = `objectid%3D'${objectId}'`;
  return getIpdTractDataFromWhereClause(clause);
}

export const decodeSearchParams = (searchParams: URLSearchParams) => {
  console.log(searchParams);
  return [...searchParams.entries()].reduce((acc, [key, val]) => {
    try {
      return {
        ...acc,
        [key]: JSON.parse(val),
      };
    } catch {
      return {
        ...acc,
        [key]: val,
      };
    }
  }, {});
};

export const encodeSearchParams = (params: Record<string, string>) => createSearchParams(params);
