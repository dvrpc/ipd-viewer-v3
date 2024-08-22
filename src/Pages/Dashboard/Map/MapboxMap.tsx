import { useRef, useEffect, useState, useCallback } from 'react';
import mapboxgl, { LngLat, LngLatBounds, Map, NavigationControl } from 'mapbox-gl';
import { Box } from '@mui/material';
import sources from './mapSources';
import getLayers from './mapLayers';
import { MouseEvent, IpdTractData, SourceLayerOptions, BoundaryData, IndicatorIds, MapOptions } from '../../../types';
import { useAppDispatch, useAppSelector } from '../../../redux/hooks';
import {
  setSelectedMapOption,
  setSelectedMunicipality,
  setSelectedContent,
  setSelectedIndicator,
  setSelectedId,
  setSelectedTractData,
  setSelectedLayer,
} from '../../../redux/slices/dataSlice';
import { mapOptionLayerMap, sourceLayerMapOptionMap } from '../../../consts';
import { decodeSearchParams, encodeSearchParams } from './utils';
import '../../../index.css';
import RemoveSelectionPopup from './RemoveSelectionPopup';
import Legend from './Legend';
import { useSearchParams } from 'react-router-dom';
import { showMapErrorToast } from '../../../utils';
import { geocoder, tooltip } from './consts';

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;

function MapboxMap() {
  const dispatch = useAppDispatch();
  const [searchParams, _setSearchParams] = useSearchParams();
  const [hoverId, _setHoverId] = useState<string>('');
  const [clickId, _setClickId] = useState<string>('');
  const [loaded, setLoaded] = useState(false);
  const sidebarFilters = useAppSelector((state) => state.data.sidebarFilters);
  const selectedLayer = useAppSelector((state) => state.data.selectedLayer);

  const searchParamsRef = useRef(searchParams);
  const clickIdRef = useRef(clickId);
  const hoverIdRef = useRef(hoverId);
  const selectedLayerRef = useRef(selectedLayer);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<Map>();

  const setHoverId = (id: string) => {
    hoverIdRef.current = id;
    _setHoverId(id);
  };

  const setClickId = (id: string) => {
    clickIdRef.current = id;
    _setClickId(id);
  };

  const setSearchParams = (params: URLSearchParams) => {
    searchParamsRef.current = params;
    _setSearchParams(params);
  };

  const _setSelectedLayer = (layer: MapOptions) => {
    selectedLayerRef.current = layer;
    dispatch(setSelectedLayer(layer));
  };

  const closeSidebar = () => {
    dispatch(setSelectedContent(''));
  };

  //TODO: refacotr
  const handleRemoveSelection = () => {
    const map = mapRef.current;
    if (!map) return;
    setClickId('');
    dispatch(setSelectedTractData({} as IpdTractData));
    dispatch(setSelectedId(''));
    map.removeFeatureState({
      source: 'ipd',
    });
    map.removeFeatureState({
      source: 'boundaries',
      sourceLayer: 'municipalities',
    });
    map.removeFeatureState({
      source: 'boundaries',
      sourceLayer: 'county',
    });
    map.setLayoutProperty('ipd-click', 'visibility', 'none');
    map.setLayoutProperty('municipality-click', 'visibility', 'none');
    map.setLayoutProperty('county-click', 'visibility', 'none');
    map.fitBounds([
      [-76.09405517578125, 39.49211914385648],
      [-74.32525634765625, 40.614734298694216],
    ]);
    setSearchParams(new URLSearchParams());
    closeSidebar();
  };

  const resetFeatureStates = () => {
    const map = mapRef.current;
    if (!map) return;
    map.removeFeatureState({
      source: 'ipd',
    });
    map.removeFeatureState({
      source: 'boundaries',
      sourceLayer: 'municipalities',
    });
    map.removeFeatureState({
      source: 'boundaries',
      sourceLayer: 'county',
    });
  };

  const setHover = (hover: boolean, layer: string) => {
    const map = mapRef.current;
    if (!map) return;

    const isDefaultLayer = layer === 'ipd-fill';

    map.setFeatureState(
      {
        source: isDefaultLayer ? 'ipd' : 'boundaries',
        ...(!isDefaultLayer && { sourceLayer: layer }),
        id: hoverIdRef.current,
      },
      { hover: hover },
    );
  };

  const populateDataFromBoundarySelection = (
    selected: boolean,
    layer: string,
    properties: BoundaryData,
    id?: string,
  ) => {
    const map = mapRef.current;
    if (!map) return;

    map.setFeatureState(
      {
        source: 'boundaries',
        sourceLayer: layer,
        id: id ? id : hoverIdRef.current,
      },
      { selected: selected },
    );

    if (layer === 'municipalities') {
      dispatch(setSelectedMunicipality(properties.name));
      dispatch(setSelectedId(properties.geoid));
    } else {
      dispatch(setSelectedId(properties.name));
    }
  };

  const populateDataFromTractSelection = (selected: boolean, properties: IpdTractData, id?: string) => {
    const map = mapRef.current;
    if (!map) return;

    map.setFeatureState(
      {
        source: 'ipd',
        id: id ? id : hoverIdRef.current,
      },
      { selected: selected },
    );

    dispatch(setSelectedTractData(properties));
    dispatch(setSelectedId(properties.geoid20));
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

  const setMapFromUrlParams = () => {
    const map = mapRef.current;
    if (!map || loaded || searchParams.size === 0) return;
    map.scrollZoom.enable();
    map.dragPan.enable();
    const lng = searchParams.get('lng') + '';
    const lat = searchParams.get('lat') + '';
    const id = searchParams.get('id');

    if (id) setHoverId(id);
    const lnglat = new LngLat(parseFloat(lng), parseFloat(lat));
    const point = map.project(lnglat);

    map.fire('click', {
      latLng: lnglat,
      point: point,
      orignalEvent: {},
    });

    setLoaded(true);
  };

  const hoverGeoFill = (e: MouseEvent, layer: SourceLayerOptions) => {
    if (!e.features) return;
    const map = mapRef.current;
    if (!map) return;

    map.getCanvas().style.cursor = 'pointer';

    if (e.features.length > 0) {
      if (hoverIdRef.current) {
        setHover(false, layer);
      }

      setHoverId('' + e.features[0].id);
      setHover(true, layer);

      const ipdData = e.features[0].properties;
      if (!ipdData) return;

      const isDefaultLayer = layer === 'ipd-fill';
      const primaryText: string = isDefaultLayer
        ? ipdData.namelsad
        : layer === 'municipalities'
          ? ipdData.name
          : ipdData.name + ' County';

      const secondaryText: string = isDefaultLayer
        ? ipdData.mun1
        : layer === 'municipalities'
          ? ipdData.cty + ' County'
          : '';

      const tooltipHTML = `<div class='tooltip-text-wrapper'>
        <span class='tooltip-primary-text'>${primaryText}</span>
        ${secondaryText && `<span class='tooltip-secondary-text'>${secondaryText}</span>`}
      <div>`;
      tooltip.setLngLat(e.lngLat.wrap()).setHTML(tooltipHTML).addTo(map);
    }
  };

  // When the mouse leaves the state-fill layer, update the feature state of the
  // previously hovered feature.
  const leaveGeoFill = (layer: string) => {
    const map = mapRef.current;
    if (!map) return;

    map.getCanvas().style.cursor = '';
    tooltip.remove();

    if (hoverIdRef.current.length) {
      setHover(false, layer);
    }

    setHoverId('');
  };

  const clickFill = (e: MouseEvent, layer: SourceLayerOptions) => {
    if (!e.features?.length) return;
    const map = mapRef.current;
    if (!map) return;

    const isDefaultLayer = layer === 'ipd-fill';
    const feature = e.features[0];
    const featureId: string = '' + feature.id;

    closeSidebar();

    // @ts-expect-error: Type detected as geometry but oddly cannot see coordinates property
    centerMap(feature.geometry.coordinates[0] as LngLat[]);
    const activeClicked = clickIdRef.current;

    if (activeClicked.length) {
      resetFeatureStates();
    }

    if (typeof e.lngLat == 'object') {
      //for some unknown reason on load it comes in as e.latLng instead of e.lngLat. This is a workaround to prevent breaking
      const newSearchParams = encodeSearchParams({
        ...decodeSearchParams(searchParams),
        lat: e.lngLat.lat + '',
        lng: e.lngLat.lng + '',
        layer: layer,
        id: featureId,
      });
      setSearchParams(newSearchParams);
    }

    const layerId = isDefaultLayer ? 'ipd-click' : layer === 'municipalities' ? 'municipality-click' : 'county-click';
    map.setLayoutProperty(layerId, 'visibility', 'visible');

    if (sourceLayerMapOptionMap[layer] !== selectedLayerRef.current) {
      _setSelectedLayer(sourceLayerMapOptionMap[layer]);
      setSelectedTractData({} as IpdTractData);
    }

    if (isDefaultLayer) {
      const properties = feature.properties as IpdTractData;
      populateDataFromTractSelection(true, properties);
    } else {
      const properties = feature.properties as BoundaryData;
      populateDataFromBoundarySelection(true, layer, properties);
    }
    setClickId(featureId);
  };

  useEffect(() => {
    if (!mapContainerRef.current) return;

    const noParams = searchParams.size === 0;

    mapRef.current = new Map({
      container: mapContainerRef.current,
      style: 'mapbox://styles/crvanpollard/clmqidmqj04uh01ma2mkla3yz',
      center: [-75.2273, 40.071],
      trackResize: true,
      scrollZoom: noParams,
      dragPan: noParams,
      bounds: [
        [-76.09405517578125, 39.49211914385648],
        [-74.32525634765625, 40.614734298694216],
      ],
    });

    const map = mapRef.current;

    map.on('load', () => {
      map.addControl(geocoder, 'top-right');
      map.addControl(new NavigationControl());
      // mapboxMap.addControl(new CustomNavigationControl());

      const paramLayer = searchParams.get('layer') as SourceLayerOptions;
      const initialIndicator = searchParams.get('indicator') as IndicatorIds;
      if (
        (paramLayer === 'municipalities' || paramLayer === 'county') &&
        sidebarFilters.selectedMapOptionPrevious === ''
      ) {
        dispatch(setSelectedMapOption(sourceLayerMapOptionMap[paramLayer]));
      }

      if (initialIndicator) {
        dispatch(setSelectedIndicator(initialIndicator));
      }
      const layers = getLayers(paramLayer ? paramLayer : 'ipd-fill', initialIndicator);

      for (const source in sources) map.addSource(source, sources[source]);
      for (const layer in layers) {
        const beforeId = layers[layer].type === 'fill' ? 'waterway-shadow' : 'road-label';
        map.addLayer(layers[layer], beforeId);
      }

      map.on('mousemove', 'ipd-fill', (e) => hoverGeoFill(e, 'ipd-fill'));
      map.on('mouseleave', 'ipd-fill', () => leaveGeoFill('ipd-fill'));
      map.on('mousemove', 'municipality-fill', (e) => hoverGeoFill(e, 'municipalities'));
      map.on('mouseleave', 'municipality-fill', () => leaveGeoFill('municipalities'));
      map.on('mousemove', 'county-fill', (e) => hoverGeoFill(e, 'county'));
      map.on('mouseleave', 'county-fill', () => leaveGeoFill('county'));
      map.on('click', 'ipd-fill', (e) => clickFill(e, 'ipd-fill'));
      map.on('click', 'municipality-fill', (e) => clickFill(e, 'municipalities'));
      map.on('click', 'county-fill', (e) => clickFill(e, 'county'));
      map.once('idle', () => setMapFromUrlParams());

      map.on('error', (e) => {
        console.log(e);
        showMapErrorToast(e);
      });
    });
  }, []);

  const updateLayerVisibilityForIndicatorChange = useCallback(() => {
    if (!mapRef.current) return;
    if (sidebarFilters.selectedIndicatorPrevious === '') return;

    const map = mapRef.current;
    map.setLayoutProperty(sidebarFilters.selectedIndicatorPrevious, 'visibility', 'none');
    map.setLayoutProperty(sidebarFilters.selectedIndicator, 'visibility', 'visible');
  }, [mapRef, sidebarFilters.selectedIndicatorPrevious, sidebarFilters.selectedIndicator]);

  const updateMapForSelectionChange = useCallback(() => {
    if (!mapRef.current) return;

    const previousMapOption = sidebarFilters.selectedMapOptionPrevious;
    if (previousMapOption === '') return;

    const map = mapRef.current;
    map.setLayoutProperty(mapOptionLayerMap[previousMapOption], 'visibility', 'none');
    map.setLayoutProperty(mapOptionLayerMap[sidebarFilters.selectedMapOption], 'visibility', 'visible');
    map.setLayoutProperty(mapOptionLayerMap[previousMapOption].split('-')[0] + '-click', 'visibility', 'none');

    const previousDefaultLayer = sidebarFilters.selectedMapOptionPrevious === 'Census Tracts';

    map.removeFeatureState({
      source: previousDefaultLayer ? 'ipd' : 'boundaries',
      ...(!previousDefaultLayer && {
        sourceLayer: sidebarFilters.selectedMapOptionPrevious === 'Municipalities' ? 'municipalities' : 'county',
      }),
    });
  }, [mapRef, sidebarFilters.selectedMapOption, sidebarFilters.selectedMapOptionPrevious]);

  useEffect(() => {
    updateLayerVisibilityForIndicatorChange();
  }, [sidebarFilters.selectedIndicator, updateLayerVisibilityForIndicatorChange]);

  useEffect(() => {
    updateMapForSelectionChange();
  }, [sidebarFilters.selectedMapOption, updateMapForSelectionChange]);

  return (
    <>
      <Legend />
      {clickId && <RemoveSelectionPopup handleClick={handleRemoveSelection} />}
      <Box ref={mapContainerRef} flex={1} />
    </>
  );
}

export default MapboxMap;
