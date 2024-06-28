import { Map } from 'mapbox-gl';
import { IpdTractData } from '../../types';
import { useAppDispatch } from '../../redux/hooks';
import { setIsLoading } from '../../redux/slices/dataSlice';
import { getIpdTractDataFromWhereClause } from '../../api/demographics';
import { createSearchParams } from 'react-router-dom';

// export function getDvrpcExtentButton(map: Map) {
//   let zoom = window.innerWidth <= 420 ? 7.3 : 8.42;

//   const dvrpcExtent = {
//     center: [-75.2273, 40.071],
//     zoom: zoom,
//     pitch: 0,
//     bearing: 0
//   };

//   // create custom button elements
//   const button = document.createElement('button');
//   const icon = document.createElement('img');

//   button.type = 'button';
//   button.title = 'Zoom to regional extent';

//   button.id = 'extent-btn';
//   icon.id = 'regional-extent-img';
//   icon.alt = 'DVRPC Alternative Logo';
//   icon.src = 'https://www.dvrpc.org/img/banner/new/bug-favicon.png';

//   button.classList.add('mapboxgl-ctrl-icon');
//   button.classList.add('mapboxgl-ctrl-dvrpc');

//   button.setAttribute('aria-label', 'Default DVRPC Extent');

//   button.onclick = () =>
//     map.flyTo({ center: dvrpcExtent.center, zoom: dvrpcExtent.zoom });

//   button.appendChild(icon);

//   return button;
// }

export async function getMunicipalityTractData(mcd_geoid: string) {
  const clause = `'${mcd_geoid}'+in+(mcdgeo1%2C+mcdgeo2%2C+mcdgeo3)`;
  return getIpdTractDataFromWhereClause(clause);
}

export async function getCountyTractData(county: string) {
  const clause = `co_name%3D'${county}'`;
  return getIpdTractDataFromWhereClause(clause);
}

export async function getTractDataFromId(objectId: string) {
  debugger;
  const clause = `objectid%3D'${objectId}'`;
  return getIpdTractDataFromWhereClause(clause);
}

export const decodeSearchParams = (searchParams: URLSearchParams) => {
  console.log(searchParams)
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
