import { useRef, useEffect } from 'react';
import { Map } from 'mapbox-gl'; // eslint-disable-line import/no-webpack-loader-syntax
import mapboxgl from 'mapbox-gl';
import { Box } from '@mui/material';
import { CustomNavigationControl } from './CustomNavigationControl';
import sources from './mapSources';
import layers from './mapLayers';
// import MapboxGeocoder = require('@mapbox/mapbox-gl-geocoder');

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;

// const geocoder = new MapboxGeocoder({
//   accessToken: mapboxgl.accessToken,
//   placeholder: 'Zoom to location',
//   bbox: [
//       -76.09405517578125, 39.49211914385648, -74.32525634765625,
//       40.614734298694216
//   ],
//   marker: false
// });


function MapboxMap() {
  const mapContainer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapContainer.current) {
      return;
    }

    const map = new Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/streets-v11',
      center: [-75.2273, 40.071],
      bounds: [
          [-76.09405517578125, 39.49211914385648],
          [-74.32525634765625, 40.614734298694216]
      ]
    });

    map.on("load", () => {
      map.addControl(new CustomNavigationControl());
      for (const source in sources) map.addSource(source, sources[source]);
      for (const layer in layers) map.addLayer(layers[layer], 'road-label');

      // map.on('mousemove', 'tract-fill', (e) => hoverGeoFill(e, 'tracts'));
      // map.on('mouseleave', 'tract-fill', () => leaveGeoFill('tracts'));
    })
    

  });

  return (
    <Box
      ref={mapContainer}
      flex={1}
    />
  );
}

export default MapboxMap;
