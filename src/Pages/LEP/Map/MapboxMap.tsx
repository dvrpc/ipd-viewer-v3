import { useRef, useEffect, useState } from 'react';
import mapboxgl, { LngLat, LngLatBounds, Map, NavigationControl } from 'mapbox-gl';
import { Box, styled, useMediaQuery } from '@mui/material';
import sources from './mapSources';
import getLayers from './mapLayers';
import { MouseEvent } from '../../../types';

import '../../../index.css';
import RemoveSelectionPopup from './RemoveSelectionPopup';
import Legend from './Legend';
import { showMapErrorToast } from '../../../utils';
import { geocoder, tooltip } from './consts';

import theme from '../../../theme';
import { LepLayerId, LepProperties } from '../types';
import { layerBoundaryTypeMap } from '../consts';

interface Props {
  onTractClick?: (properties: LepProperties) => void;
  selectedLayer: LepLayerId;
  setSelectedProperties: (properties: LepProperties | undefined) => void;
}

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;

export const StyledMapContainer = styled(Box)(({ theme }) => ({
  [theme.breakpoints.down('sm')]: {
    width: '100%',
    height: `70%`,
    top: 60,
  },
  [theme.breakpoints.up('sm')]: {
    flex: 1,
  },
}));

function MapboxMap(props: Props) {
  const { onTractClick, selectedLayer, setSelectedProperties } = props;
  const [hoverId, _setHoverId] = useState<string>('');
  const [clickId, _setClickId] = useState<string>('');
  const [isMapLoaded, setIsMapLoaded] = useState<boolean>(false);
  const [currentLayer, setCurrentLayer] = useState<LepLayerId>(selectedLayer);
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  // const boundaryType = layerBoundaryTypeMap[selectedLayer];
  // const source = `lep-${boundaryType}`;
  // const sourceLayer = `limitedenglishproficiency${boundaryType == 'puma' ? 'puma' : ''}`;


  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<Map>();
  const hoverIdRef = useRef(hoverId);
  const boundaryTypeRef = useRef(layerBoundaryTypeMap[selectedLayer])
  const clickIdRef = useRef(clickId);


  // ref required for hoverId as mounting/unmounting hover events is too slow for fast mouse movement
  const setHoverId = (id: string) => {
    hoverIdRef.current = id;
    _setHoverId(id);
  };

  const setClickId = (id: string) => {
    clickIdRef.current = id;
    _setClickId(id);
  }
  const resetFeatureStates = () => {
    const map = mapRef.current;
    const source = `lep-${boundaryTypeRef.current}`;
    const sourceLayer = `limitedenglishproficiency${boundaryTypeRef.current == 'puma' ? 'puma' : ''}`;
    if (!map) return;
    setSelectedProperties(undefined);
    map.removeFeatureState({
      source,
      sourceLayer,
    });
  };

  const handleRemoveSelection = () => {
    const map = mapRef.current;
    if (!map) return;
    setClickId('');

    resetFeatureStates();

    map.setLayoutProperty(`${boundaryTypeRef.current}-click`, 'visibility', 'none');

    map.fitBounds([
      [-76.09405517578125, 39.49211914385648],
      [-74.32525634765625, 40.614734298694216],
    ]);
  };

  const setHover = (hover: boolean, id: string) => {
    const map = mapRef.current;
    if (!map) return;

    const source = `lep-${boundaryTypeRef.current}`;
    const sourceLayer = `limitedenglishproficiency${boundaryTypeRef.current == 'puma' ? 'puma' : ''}`;
    map.setFeatureState(
      {
        source,
        sourceLayer,
        id: id,
      },
      { hover: hover },
    );
  };

  const centerMap = (coordinates: LngLat[]) => {
    const map = mapRef.current;
    if (!map) return;

    const bounds = coordinates.reduce(
      function (bounds: LngLatBounds, coord: LngLat) {
        return bounds.extend(coord);
      },
      new mapboxgl.LngLatBounds(coordinates[0], coordinates[0]),
    );

    map.fitBounds(bounds, {
      padding: 160,
      maxZoom: 12,
    });
  };

  const hoverGeoFill = (e: MouseEvent) => {
    if (!e.features) return;
    const map = mapRef.current;
    if (!map) return;

    const hoverId = hoverIdRef.current;

    map.getCanvas().style.cursor = 'pointer';

    const foundHoverId = e.features[0].id + '';

    if (e.features.length > 0) {
      if (hoverId && foundHoverId !== hoverId) {
        setHover(false, hoverId);
      }

      setHoverId(foundHoverId);
      setHover(true, foundHoverId);

      const properties = e.features[0].properties;
      if (!properties) return;

      const type = boundaryTypeRef.current;
      const tooltipHTML = `<div class='tooltip-text-wrapper'>
        <span>${type === 'tract' ? `Census Tract: ${properties.tract}` : `PUMA: ${properties.public_use_microdata_area}`}</span>
      <div>`;
      tooltip.setLngLat(e.lngLat.wrap()).setHTML(tooltipHTML).addTo(map);
    }
  };

  const leaveGeoFill = () => {
    const map = mapRef.current;
    if (!map) return;

    const hoverId = hoverIdRef.current;

    map.getCanvas().style.cursor = '';
    tooltip.remove();

    if (hoverId) {
      setHover(false, hoverId);
    }

    setHoverId('');
  };

  const clickFill = (e: MouseEvent) => {
    if (!e.features?.length) return;
    const map = mapRef.current;
    if (!map) return;

    const feature = e.features[0];
    const featureId: string = '' + feature.id;

    // @ts-expect-error: Type detected as geometry but oddly cannot see coordinates property
    let coordinates = feature.geometry.coordinates[0];
    if (coordinates[0].length > 2) {
      //
      // @ts-expect-error: Edge case where boundary has seperation (doylestown township), type doesn't account for this
      coordinates = feature.geometry.coordinates[0][0];
    }

    centerMap(coordinates as LngLat[]);
    const activeClicked = clickIdRef.current;

    if (activeClicked.length) {
      console.log('resetting feature states');
      resetFeatureStates();
    }

    const source = `lep-${boundaryTypeRef.current}`;
    const sourceLayer = `limitedenglishproficiency${boundaryTypeRef.current == 'puma' ? 'puma' : ''}`;

    map.setFeatureState({ source, sourceLayer, id: featureId }, { selected: true });
    map.setLayoutProperty(`${boundaryTypeRef.current}-click`, 'visibility', 'visible');

    setClickId(featureId);
    if (onTractClick && feature.properties) {
      onTractClick(feature.properties as LepProperties);
    }
  };

  useEffect(() => {
    if (!mapContainerRef.current) return;

    mapRef.current = new Map({
      container: mapContainerRef.current,
      style: 'mapbox://styles/crvanpollard/cm1qifnx400ik01pdehvw8xc6',
      center: [-75.2273, 40.071],
      trackResize: true,
      bounds: [
        [-76.09405517578125, 39.49211914385648],
        [-74.32525634765625, 40.614734298694216],
      ],
    });

    const map = mapRef.current;

    map.on('load', () => {
      map.addControl(geocoder, 'top-right');
      map.addControl(new NavigationControl());

      const layers = getLayers();

      for (const source in sources) map.addSource(source, sources[source]);
      for (const layer in layers) {
        const beforeId = layers[layer].type === 'fill' ? 'waterway-shadow' : 'road-label';
        map.addLayer(layers[layer], beforeId);
      }

      map.on('mousemove', ['tract-fill', 'puma-fill'], hoverGeoFill);
      map.on('mouseleave', ['tract-fill', 'puma-fill'], leaveGeoFill);
      map.on('click', ['tract-fill', 'puma-fill'], clickFill);

      map.on('error', (e) => {
        console.log(e);
        showMapErrorToast(e);
      });

      setIsMapLoaded(true);
      return () => {
        map.off('mousemove', ['tract-fill', 'puma-fill'], hoverGeoFill);
        map.off('mouseleave', ['tract-fill', 'puma-fill'], leaveGeoFill);
        map.off('click', ['tract-fill', 'puma-fill'], clickFill);
      };
    });
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    // const boundaryType = boundaryTypeRef.current
    if (!map || !isMapLoaded || !boundaryTypeRef.current) return;

    const previousBoundaryType = boundaryTypeRef.current
    const newBoundaryType = layerBoundaryTypeMap[selectedLayer]

    // resetFeatureStates();
    handleRemoveSelection()

    map.setLayoutProperty(currentLayer, 'visibility', 'none');
    map.setLayoutProperty(selectedLayer, 'visibility', 'visible');

    // console.log(`${boundaryType}-fill`)
    if (previousBoundaryType !== newBoundaryType) {
      boundaryTypeRef.current = newBoundaryType;
      map.setLayoutProperty(`${previousBoundaryType}-fill`, 'visibility', 'none');
      map.setLayoutProperty(`${previousBoundaryType}-outline`, 'visibility', 'none');
      map.setLayoutProperty(`${newBoundaryType}-fill`, 'visibility', 'visible');
      map.setLayoutProperty(`${newBoundaryType}-outline`, 'visibility', 'visible');

      map.setLayoutProperty('municipality-outline-base', 'visibility', newBoundaryType === 'tract' ? 'visible' : 'none');
    }

    setCurrentLayer(selectedLayer);
  }, [selectedLayer]);


  return (
    <>
      {!isMobile && <Legend selectedLayer={selectedLayer} />}
      {clickId && <RemoveSelectionPopup handleClick={handleRemoveSelection} />}
      <StyledMapContainer ref={mapContainerRef} />
    </>
  );
}

export default MapboxMap;
