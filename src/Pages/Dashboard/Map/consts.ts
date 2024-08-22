import MapboxGeocoder from '@mapbox/mapbox-gl-geocoder';
import mapboxgl from 'mapbox-gl';
import { Popup } from 'mapbox-gl';

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;

export const tooltip = new Popup({
  closeButton: false,
  closeOnClick: false,
  anchor: 'left',
  offset: 25,
});

export const geocoder = new MapboxGeocoder({
  accessToken: mapboxgl.accessToken,
  placeholder: 'Search to location',
  bbox: [-76.09405517578125, 39.49211914385648, -74.32525634765625, 40.614734298694216],
  marker: false,
});
