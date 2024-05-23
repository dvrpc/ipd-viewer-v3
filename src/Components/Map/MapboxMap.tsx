import { useRef, useEffect, useState } from 'react';
import { Map, NavigationControl, Popup } from 'mapbox-gl'; // eslint-disable-line import/no-webpack-loader-syntax
import mapboxgl from 'mapbox-gl';
import { Box } from '@mui/material';
import { CustomNavigationControl } from './CustomNavigationControl';
import sources from './mapSources';
import layers from './mapLayers';
import { MouseEvent, IpdTractData } from '../../types';
import MapboxGeocoder from '@mapbox/mapbox-gl-geocoder';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { setSelectedTractId, setSelectedTractData } from '../../redux/slices/dataSlice';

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
  const dispatch = useAppDispatch()

  const [hoverId, _setHoverId] = useState<string>('');
  const selectedTractId = useAppSelector(state => state.data.selectedTractId)

  const selectedTractIdRef = useRef(selectedTractId)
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

    const hoverGeoFill = (e: MouseEvent) => {
      if (!e.features) return;

      map.getCanvas().style.cursor = 'pointer';

      if (e.features.length > 0) {
        if (hoverIdRef.current) {
          map.setFeatureState(
            {
              source: 'ipd',
              // sourceLayer: fillLayer,
              id: hoverIdRef.current
            },
            { hover: false }
          );
        }

        setHoverId('' + e.features[0].id);

        map.setFeatureState(
          {
            source: 'ipd',
            // sourceLayer: fillLayer,
            id: hoverIdRef.current
          },
          { hover: true }
        );

        const ipdData = e.features[0].properties;

        if(!ipdData) return;

        const tooltipHTML = `<p>Municipality: ${ipdData.mun1}</p><p>Census Tract: ${ipdData.namelsad}</p>`;

        popup.setLngLat(e.lngLat.wrap()).setHTML(tooltipHTML).addTo(map);
      }
    };

    // When the mouse leaves the state-fill layer, update the feature state of the
    // previously hovered feature.
    const leaveGeoFill = () => {
      if (!map) return;

      map.getCanvas().style.cursor = '';
      popup.remove()

      if (hoverIdRef.current.length) {
        map.setFeatureState(
          {
            source: 'ipd',
            // sourceLayer: fillLayer,
            id: hoverIdRef.current
          },
          { hover: false }
        );
      }

      setHoverId('');
    };

    const clickFill = (e: MouseEvent, clickLayer: string) => {
      if (!e.features?.length) return;
      const feature = e.features[0];
      const properties = feature.properties as IpdTractData;
      const tractId : string = '' + feature.id;

      // @ts-ignore: Type detected as geometry but oddly cannot see coordinates property 
      const geo = feature.geometry.coordinates[0];

      const geoMid = Math.floor(geo.length / 2);
      const a = geo[0];
      const b = geo[geoMid];

      map.fitBounds([a, b], {
        padding: { top: 0, bottom: 30, left: 0, right: 0 },
        maxZoom: 10
      });

      // show/hide clicked fill
      const activeClicked = selectedTractIdRef.current
      if(activeClicked?.length) map.setFilter(activeClicked, ['==', ['id'], ''])

      map.setFilter(clickLayer, ['==', ['id'], tractId])
      dispatch(setSelectedTractId(tractId))
      dispatch(setSelectedTractData(properties))
      // localStorage.setItem('clickedLayer', clickLayer)

      // handle sidebar elements
      // mapStart.removeAttribute('open')
      // handleBlockGroups(props,map)
      // mapDetails.style.display = "inline-block";
    };

    map.on('load', () => {
      map.addControl(geocoder, 'top-right');
      map.addControl(new NavigationControl())
      map.addControl(new CustomNavigationControl());

      for (const source in sources) map.addSource(source, sources[source]);
      for (const layer in layers) map.addLayer(layers[layer], 'road-label');

      map.on('mousemove', 'ipd-fill', (e) => hoverGeoFill(e));
      map.on('mouseleave', 'ipd-fill', () => leaveGeoFill());
      map.on('click', 'ipd-fill', (e) => clickFill(e, 'ipd-click'));
    });

    map.on('idle', () => {
      const spinner = map.getContainer().querySelector('.lds-ring');
      spinner?.classList.remove('lds-ring-active');
    });

    // setMap(map)
  }, []);

  return <Box ref={mapContainer} flex={1} />;
}

export default MapboxMap;
