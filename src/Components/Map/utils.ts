import { Map } from 'mapbox-gl';
import { IpdTractData } from '../../types';
import { useAppDispatch } from '../../redux/hooks';
import { setIsLoading } from '../../redux/slices/dataSlice';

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

async function getIpdTractDataFromWhereClause(clause: string) {
  const tracts: IpdTractData[] = [];
  const queryUrl = `https://arcgis.dvrpc.org/portal/rest/services/Demographics/ipd_2022/FeatureServer/0/query?where=${clause}&returnGeometry=false&outFields=*&SR=4236&geometryPrecision=9&f=json`;

  try {
    const res = await fetch(queryUrl, {
      method: 'GET',
    });

    const data = await res.json();

    if (res.ok) {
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

export async function getMunicipalityTractData(mcd_geoid: string) {
  const clause = `'${mcd_geoid}'+in+(mcdgeo1%2C+mcdgeo2%2C+mcdgeo3)`;
  return getIpdTractDataFromWhereClause(clause);
}

export async function getCountyTractData(county: string) {
  const clause = `co_name%3D'${county}'`;
  return getIpdTractDataFromWhereClause(clause);
}

// export async function getCountyTractData(county)
