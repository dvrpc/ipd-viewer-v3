import { useRef, useEffect, useState, useCallback } from 'react';
import mapboxgl, { LngLat, LngLatBounds, Map, NavigationControl } from 'mapbox-gl';
import { Box, styled, useMediaQuery } from '@mui/material';
import sources from './mapSources';
import getLayers from './mapLayers';
import { MouseEvent, IpdTractData, BoundaryData, IndicatorIds, BoundaryTypes, UrlParams } from '../../../types';
import { useAppDispatch, useAppSelector } from '../../../redux/hooks';
import {
  setSelectedMunicipality,
  setSelectedContent,
  setSelectedIndicator,
  setSelectedId,
  setSelectedTractData,
  setSelectedLayer,
  setSelectedBoundaryType,
  setPreviousUrl,
} from '../../../redux/slices/dataSlice';
import '../../../index.css';
import RemoveSelectionPopup from './RemoveSelectionPopup';
import Legend from './Legend';
import { showMapErrorToast, titleCase } from '../../../utils';
import { geocoder, tooltip } from './consts';
import { boundaryTypeSourceLayerLookup } from '../../../consts';
import useUrlParams from '../../../hooks/useUrlParams';
import { useLocation } from 'react-router-dom';
import theme from '../../../theme';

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

function MapboxMap() {
  const dispatch = useAppDispatch();
  const location = useLocation();
  const [urlParams, setUrlParams] = useUrlParams();
  const [hoverId, _setHoverId] = useState<string>('');
  const [clickId, setClickId] = useState<string>('');
  const [loaded, setLoaded] = useState(false);
  const sidebarFilters = useAppSelector((state) => state.data.sidebarFilters);
  const selectedBoundaryType = useAppSelector((state) => state.data.sidebarFilters.selectedBoundaryType);
  const selectedLayer = useAppSelector((state) => state.data.selectedLayer);
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<Map>();
  const hoverIdRef = useRef(hoverId);

  // ref required for hoverId as mounting/unmounting hover events is too slow for fast mouse movement
  const setHoverId = (id: string) => {
    hoverIdRef.current = id;
    _setHoverId(id);
  };

  const closeSidebar = () => {
    dispatch(setSelectedContent(''));
  };

  const resetFeatureStates = () => {
    const map = mapRef.current;
    if (!map) return;
    map.removeFeatureState({
      source: 'title_vi_indicators_latest',
      sourceLayer: 'title_vi_indicators_latest',
    });
    map.removeFeatureState({
      source: 'boundaries',
      sourceLayer: 'muni',
    });
    map.removeFeatureState({
      source: 'boundaries',
      sourceLayer: 'county',
    });
  };
  //TODO: refacotr
  const handleRemoveSelection = () => {
    const map = mapRef.current;
    if (!map) return;
    setClickId('');
    dispatch(setSelectedTractData({} as IpdTractData));
    dispatch(setSelectedId(''));

    resetFeatureStates();

    map.setLayoutProperty('tract-click', 'visibility', 'none');
    map.setLayoutProperty('municipality-click', 'visibility', 'none');
    map.setLayoutProperty('county-click', 'visibility', 'none');
    map.fitBounds([
      [-76.09405517578125, 39.49211914385648],
      [-74.32525634765625, 40.614734298694216],
    ]);
    setUrlParams({});
    closeSidebar();
  };

  const setHover = (hover: boolean, layer: BoundaryTypes, id: string) => {
    const map = mapRef.current;
    if (!map) return;

    const isDefaultLayer = layer === 'tract';

    map.setFeatureState(
      {
        source: isDefaultLayer ? 'title_vi_indicators_latest' : 'boundaries',
        sourceLayer: isDefaultLayer ? 'title_vi_indicators_latest' : boundaryTypeSourceLayerLookup[layer],
        id: id,
      },
      { hover: hover },
    );
  };

  const populateDataFromBoundarySelection = (
    selected: boolean,
    layer: BoundaryTypes,
    properties: BoundaryData,
    id: string,
  ) => {
    const map = mapRef.current;
    if (!map) return;

    map.setFeatureState(
      {
        source: 'boundaries',
        sourceLayer: boundaryTypeSourceLayerLookup[layer],
        id: id,
      },
      { selected: selected },
    );

    if (layer === 'municipality') {
      dispatch(setSelectedMunicipality(titleCase(properties.namelsad)));
      dispatch(setSelectedId(properties.geoid));
    } else {
      dispatch(setSelectedId(properties.namelsad.split(' ')[0]));
    }
  };

  const populateDataFromTractSelection = (selected: boolean, properties: IpdTractData, id: string) => {
    const map = mapRef.current;
    if (!map) return;

    map.setFeatureState(
      {
        source: 'title_vi_indicators_latest',
        sourceLayer: 'title_vi_indicators_latest',
        id: id,
      },
      { selected: selected },
    );

    dispatch(setSelectedTractData(properties));
    dispatch(setSelectedId(properties.geoid));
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
    if (!map || loaded || Object.keys(urlParams).length === 0) return;
    map.scrollZoom.enable();
    map.dragPan.enable();
    const lng = urlParams.lng + '';
    const lat = urlParams.lat + '';
    const id = urlParams.id;

    if (id) setHoverId(id);
    const lnglat = new LngLat(parseFloat(lng), parseFloat(lat));
    const point = map.project(lnglat);

    map.fire('click', {
      lngLat: lnglat,
      point: point,
      isUrlLoad: 'true',
      orignalEvent: {},
    });

    setLoaded(true);
  };

  const hoverGeoFill = (e: MouseEvent) => {
    if (!e.features) return;
    const map = mapRef.current;
    if (!map) return;

    console.log(e)
    const hoverId = hoverIdRef.current;
    const layer = selectedBoundaryType;

    map.getCanvas().style.cursor = 'pointer';

    const foundHoverId = e.features[0].id + '';

    if (e.features.length > 0) {
      if (hoverId && foundHoverId !== hoverId) {
        setHover(false, layer, hoverId);
      }

      setHoverId(foundHoverId);
      setHover(true, layer, foundHoverId);

      const ipdData = e.features[0].properties;
      if (!ipdData) return;

      const isDefaultLayer = layer === 'tract';
      const primaryText: string = ipdData.namelsad;
      // const primaryText: string = isDefaultLayer
      //   ? ipdData.namelsad
      //   : layer === 'municipality'
      //     ? ipdData.name
      //     : ipdData.name + ' County';

      const secondaryText: string = isDefaultLayer ? ipdData.mun1 : layer === 'municipality' ? ipdData.county_name : '';

      const tooltipHTML = `<div class='tooltip-text-wrapper'>
        <span class='tooltip-primary-text'>${titleCase(primaryText)}</span>
        ${secondaryText && `<span class='tooltip-secondary-text'>${titleCase(secondaryText)}</span>`}
      <div>`;
      tooltip.setLngLat(e.lngLat.wrap()).setHTML(tooltipHTML).addTo(map);
    }
  };

  // When the mouse leaves the state-fill layer, update the feature state of the
  // previously hovered feature.
  const leaveGeoFill = () => {
    const map = mapRef.current;
    if (!map) return;

    const hoverId = hoverIdRef.current;

    const layer = selectedBoundaryType;

    map.getCanvas().style.cursor = '';
    tooltip.remove();

    if (hoverId) {
      setHover(false, layer, hoverId);
    }

    setHoverId('');
  };

  const clickFill = (e: MouseEvent) => {
    if (!e.features?.length) return;
    const map = mapRef.current;
    if (!map) return;

    const layer = selectedBoundaryType;

    const isDefaultLayer = layer === 'tract';
    const feature = e.features[0];
    const featureId: string = '' + feature.id;

    closeSidebar();

    // @ts-expect-error: Type detected as geometry but oddly cannot see coordinates property
    let coordinates = feature.geometry.coordinates[0];
    if (coordinates[0].length > 2) {
      //
      // @ts-expect-error: Edge case where boundary has seperation (doylestown township), type doesn't account for this
      coordinates = feature.geometry.coordinates[0][0];
    }

    centerMap(coordinates as LngLat[]);
    const activeClicked = clickId;

    if (activeClicked.length) {
      resetFeatureStates();
    }

    if (!('isUrlLoad' in e)) {
      const newUrlParams: UrlParams = {
        lat: e.lngLat.lat + '',
        lng: e.lngLat.lng + '',
        layer: layer,
        id: featureId,
      };
      dispatch(setPreviousUrl('map' + location.search));
      setUrlParams(newUrlParams);
    }

    const layerId = layer + '-click';
    map.setLayoutProperty(layerId, 'visibility', 'visible');

    if (layer !== selectedLayer) {
      dispatch(setSelectedLayer(layer));
      dispatch(setSelectedTractData({} as IpdTractData));
    }

    if (isDefaultLayer) {
      const properties = feature.properties as IpdTractData;
      populateDataFromTractSelection(true, properties, featureId);
    } else {
      const properties = feature.properties as BoundaryData;
      populateDataFromBoundarySelection(true, layer, properties, featureId);
    }
    setClickId(featureId);
  };

  useEffect(() => {
    if (!mapContainerRef.current) return;

    const noParams = Object.keys(urlParams).length === 0;

    mapRef.current = new Map({
      container: mapContainerRef.current,
      style: 'mapbox://styles/crvanpollard/cm1qifnx400ik01pdehvw8xc6',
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

      const paramLayer = urlParams.layer as BoundaryTypes;
      const initialIndicator = urlParams.indicator as IndicatorIds;
      if (
        (paramLayer === 'municipality' || paramLayer === 'county') &&
        sidebarFilters.selectedBoundaryTypePrevious === ''
      ) {
        dispatch(setSelectedBoundaryType(paramLayer));
      }

      if (initialIndicator) {
        dispatch(setSelectedIndicator(initialIndicator));
      }
      const layers = getLayers(paramLayer ? paramLayer : 'tract', initialIndicator);

      for (const source in sources) map.addSource(source, sources[source]);
      for (const layer in layers) {
        const beforeId = layers[layer].type === 'fill' ? 'waterway-shadow' : 'road-label';
        map.addLayer(layers[layer], beforeId);
      }

      map.once('idle', () => setMapFromUrlParams());

      map.on('error', (e) => {
        console.log(e);
        showMapErrorToast(e);
      });
    });
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    map.on('mousemove', ['tract-fill', 'municipality-fill', 'county-fill'], hoverGeoFill);
    map.on('mouseleave', ['tract-fill', 'municipality-fill', 'county-fill'], leaveGeoFill);

    return () => {
      map.off('mousemove', ['tract-fill', 'municipality-fill', 'county-fill'], hoverGeoFill);
      map.off('mouseleave', ['tract-fill', 'municipality-fill', 'county-fill'], leaveGeoFill);
    };
  }, [selectedBoundaryType]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    map.on('click', ['tract-fill', 'municipality-fill', 'county-fill'], clickFill);

    return () => {
      map.off('click', ['tract-fill', 'municipality-fill', 'county-fill'], clickFill);
    };
  }, [clickId, selectedLayer, location, urlParams, selectedBoundaryType]);

  const updateLayerVisibilityForIndicatorChange = useCallback(() => {
    if (!mapRef.current) return;
    if (sidebarFilters.selectedIndicatorPrevious === '') return;

    const map = mapRef.current;
    map.setLayoutProperty(sidebarFilters.selectedIndicatorPrevious, 'visibility', 'none');
    map.setLayoutProperty(sidebarFilters.selectedIndicator, 'visibility', 'visible');
  }, [mapRef, sidebarFilters.selectedIndicatorPrevious, sidebarFilters.selectedIndicator]);

  const updateMapForSelectionChange = useCallback(() => {
    if (!mapRef.current) return;

    const currentBoundaryType = sidebarFilters.selectedBoundaryType;
    const previousBoundaryType = sidebarFilters.selectedBoundaryTypePrevious;

    if (previousBoundaryType === '') return;

    const map = mapRef.current;
    map.setLayoutProperty(previousBoundaryType + '-fill', 'visibility', 'none');
    map.setLayoutProperty(currentBoundaryType + '-fill', 'visibility', 'visible');
    map.setLayoutProperty(previousBoundaryType + '-click', 'visibility', 'none');

    const previousDefaultLayer = previousBoundaryType === 'tract';

    map.removeFeatureState({
      source: previousDefaultLayer ? 'title_vi_indicators_latest' : 'boundaries',
      sourceLayer: previousDefaultLayer ? 'title_vi_indicators_latest' : boundaryTypeSourceLayerLookup[previousBoundaryType],
    });
  }, [mapRef, sidebarFilters.selectedBoundaryType, sidebarFilters.selectedBoundaryTypePrevious]);

  useEffect(() => {
    updateLayerVisibilityForIndicatorChange();
  }, [sidebarFilters.selectedIndicator, updateLayerVisibilityForIndicatorChange]);

  useEffect(() => {
    updateMapForSelectionChange();
  }, [sidebarFilters.selectedBoundaryType, updateMapForSelectionChange]);

  return (
    <>
      {!isMobile && <Legend />}
      {clickId && <RemoveSelectionPopup handleClick={handleRemoveSelection} />}
      <StyledMapContainer ref={mapContainerRef} />
    </>
  );
}

export default MapboxMap;
