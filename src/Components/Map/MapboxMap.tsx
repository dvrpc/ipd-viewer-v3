import { useRef, useEffect, useState } from 'react';
import { Map, Popup } from 'mapbox-gl'; // eslint-disable-line import/no-webpack-loader-syntax
import mapboxgl from 'mapbox-gl';
import { Box } from '@mui/material';
import { CustomNavigationControl } from './CustomNavigationControl';
import sources from './mapSources';
import layers from './mapLayers';
import { MouseEvent, IpdTractMap } from '../../types';
import ipdTractMapUntyped from "../../../public/ipdTractMap.json"
import MapboxGeocoder from '@mapbox/mapbox-gl-geocoder';

const ipdTractMap: IpdTractMap = ipdTractMapUntyped

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;

const geocoder = new MapboxGeocoder({
  accessToken: mapboxgl.accessToken,
  placeholder: 'Zoom to location',
  bbox: [
    -76.09405517578125, 39.49211914385648, -74.32525634765625,
    40.614734298694216
  ],
  marker: false
});


const popup = new Popup({
  closeButton: false,
  closeOnClick: false,
  anchor: 'left',
  offset: 25
});

function MapboxMap() {
  // const [map, setMap] = useState<Map>()
  const [hoverId, _setHoverId] = useState<string>("")
  const hoverIdRef = useRef(hoverId);

  const setHoverId = (id: string) => {
    hoverIdRef.current = id;
    _setHoverId(id);
  };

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

    const hoverGeoFill = (e: MouseEvent, fillLayer: string) => {

      if (!e.features) return

      map.getCanvas().style.cursor = 'pointer';

      if (e.features.length > 0) {
        if (hoverIdRef.current) {
          map.setFeatureState(
            {
              source: 'boundaries',
              sourceLayer: fillLayer,
              id: hoverIdRef.current
            },
            { hover: false }
          );
        }


        setHoverId('' + e.features[0].id);

        map.setFeatureState(
          {
            source: 'boundaries',
            sourceLayer: fillLayer,
            id: hoverIdRef.current
          },
          { hover: true }
        );

        const population = e.features[0].properties?.total_pop;
        const geoid = e.features[0].properties?.geoid;
        const ipdData = ipdTractMap[geoid];

        const tooltipHTML = `<p>Municipality: ${ipdData.mun1}</p><p>Census Tract: ${ipdData.namelsad}</p><p>Population: ${population}</p>`;

        popup.setLngLat(e.lngLat.wrap()).setHTML(tooltipHTML).addTo(map);
      }
    };

    // When the mouse leaves the state-fill layer, update the feature state of the
    // previously hovered feature.
    const leaveGeoFill = (fillLayer: string) => {
      if (!map) return

      map.getCanvas().style.cursor = '';

      if (hoverIdRef.current.length) {
        map.setFeatureState(
          {
            source: 'boundaries',
            sourceLayer: fillLayer,
            id: hoverIdRef.current
          },
          { hover: false }
        );
      }

      setHoverId('');
    };


    map.on("load", () => {
      map.addControl(new CustomNavigationControl());
      map.addControl(geocoder, 'top-right');

      for (const source in sources) map.addSource(source, sources[source]);
      for (const layer in layers) map.addLayer(layers[layer], 'road-label');

      map.on('mousemove', 'tract-fill', (e) => hoverGeoFill(e, 'tracts'));
      map.on('mouseleave', 'tract-fill', () => leaveGeoFill('tracts'));
    })

    map.on('idle', () => {
      const spinner = map.getContainer().querySelector('.lds-ring');
      spinner?.classList.remove('lds-ring-active');
    });


    // setMap(map)

  }, []);

  return (
    <Box
      ref={mapContainer}
      flex={1}
    />
  );
}

export default MapboxMap;
