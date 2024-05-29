import { useRef, useEffect, useState } from 'react';
import { Map, NavigationControl, Popup } from 'mapbox-gl'; // eslint-disable-line import/no-webpack-loader-syntax
import mapboxgl from 'mapbox-gl';
import { Box } from '@mui/material';
import { CustomNavigationControl } from './CustomNavigationControl';
import sources from './mapSources';
import getLayers from './mapLayers';
import { MouseEvent, IpdTractData } from '../../types';
import MapboxGeocoder from '@mapbox/mapbox-gl-geocoder';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { setSelectedTractData } from '../../redux/slices/dataSlice';

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;

const layers = getLayers()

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
  const [clickId, _setClickId] = useState<string>('');
  const sidebarFilters = useAppSelector(state => state.sidebar)

  const clickIdRef = useRef(clickId)
  const hoverIdRef = useRef(hoverId);


  const setHoverId = (id: string) => {
    hoverIdRef.current = id;
    _setHoverId(id);
  };

  const setClickId = (id: string) => {
    clickIdRef.current = id;
    _setClickId(id);
  };

  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<Map>();

  useEffect(() => {
    if (!mapContainer.current) {
      return;
    }


    map.current = new Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/streets-v11',
      center: [-75.2273, 40.071],
      bounds: [
        [-76.09405517578125, 39.49211914385648],
        [-74.32525634765625, 40.614734298694216]
      ]
    });

    const mapboxMap = map.current;

    const hoverGeoFill = (e: MouseEvent) => {
      if (!e.features) return;

      mapboxMap.getCanvas().style.cursor = 'pointer';

      if (e.features.length > 0) {
        if (hoverIdRef.current) {
          mapboxMap.setFeatureState(
            {
              source: 'ipd',
              id: hoverIdRef.current
            },
            { hover: false }
          );
        }

        setHoverId('' + e.features[0].id);

        mapboxMap.setFeatureState(
          {
            source: 'ipd',
            id: hoverIdRef.current
          },
          { hover: true }
        );

        const ipdData = e.features[0].properties;

        if (!ipdData) return;

        const tooltipHTML = `<p>Municipality: ${ipdData.mun1}</p><p>Census Tract: ${ipdData.namelsad}</p>`;

        popup.setLngLat(e.lngLat.wrap()).setHTML(tooltipHTML).addTo(mapboxMap);
      }
    };

    // When the mouse leaves the state-fill layer, update the feature state of the
    // previously hovered feature.
    const leaveGeoFill = () => {
      if (!map) return;

      mapboxMap.getCanvas().style.cursor = '';
      popup.remove()

      if (hoverIdRef.current.length) {
        mapboxMap.setFeatureState(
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
      const tractId: string = '' + feature.id;

      // @ts-ignore: Type detected as geometry but oddly cannot see coordinates property 
      const geo = feature.geometry.coordinates[0];

      const geoMid = Math.floor(geo.length / 2);
      const a = geo[0];
      const b = geo[geoMid];

      mapboxMap.fitBounds([a, b], {
        padding: { top: 0, bottom: 30, left: 0, right: 0 },
        maxZoom: 10
      });

      // show/hide clicked fill
      const activeClicked = clickIdRef.current

      if (activeClicked.length) {
        mapboxMap.setFeatureState(
          {
            source: 'ipd',
            id: activeClicked
          },
          { selected: false }
        );
      }

      mapboxMap.setFeatureState(
        {
          source: 'ipd',
          id: tractId
        },
        { selected: true }
      );

      console.log(activeClicked)
      setClickId(tractId)
      // dispatch(setClickId(tractId))
      dispatch(setSelectedTractData(properties))
    };

    mapboxMap.on('load', () => {
      mapboxMap.addControl(geocoder, 'top-right');
      mapboxMap.addControl(new NavigationControl())
      mapboxMap.addControl(new CustomNavigationControl());

      for (const source in sources) mapboxMap.addSource(source, sources[source]);
      for (const layer in layers) mapboxMap.addLayer(layers[layer], 'road-label');

      mapboxMap.on('mousemove', 'ipd-fill', (e) => hoverGeoFill(e));
      mapboxMap.on('mouseleave', 'ipd-fill', () => leaveGeoFill());
      mapboxMap.on('click', 'ipd-fill', (e) => clickFill(e, 'ipd-click'));
    });

    mapboxMap.on('idle', () => {
      const spinner = mapboxMap.getContainer().querySelector('.lds-ring');
      spinner?.classList.remove('lds-ring-active');
    });
  }, []);

  useEffect(() => {
    if (!map.current) return;
    if (sidebarFilters.selectedIndicatorPrevious === '') return;

    const mapboxMap = map.current;
    mapboxMap.setLayoutProperty(sidebarFilters.selectedIndicatorPrevious, 'visibility', 'none')
    mapboxMap.setLayoutProperty(sidebarFilters.selectedIndicator, 'visibility', 'visible')
  }, [sidebarFilters.selectedIndicator])

  return <Box ref={mapContainer} flex={1} />;
}

export default MapboxMap;
