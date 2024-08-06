import { useRef, useEffect, useState, useCallback } from 'react';
import mapboxgl, { LngLat, LngLatBounds, Map, NavigationControl, Popup } from 'mapbox-gl';
import { Box } from '@mui/material';
import sources from './mapSources';
import getLayers from './mapLayers';
import { MouseEvent, IpdTractData, SourceLayerOptions, BoundaryData, IndicatorIds } from '../../types';
import MapboxGeocoder from '@mapbox/mapbox-gl-geocoder';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import {
  setIsLoading,
  setSelectedTractData,
  setTractBreakdown,
  setSelectedMapOption,
  setSelectedMunicipality,
  setSelectedContent,
  setSelectedIndicator,
} from '../../redux/slices/dataSlice';
import { mapOptionLayerMap, sourceLayerMapOptionMap } from '../../consts';
import { decodeSearchParams, encodeSearchParams, getCountyTractData, getMunicipalityTractData } from './utils';
import '../../index.css';
import RemoveSelectionPopup from './RemoveSelectionPopup';
import Legend from './Legend';
import { getCensusBreakdown } from '../../api/acs';
import { useSearchParams } from 'react-router-dom';

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;

const geocoder = new MapboxGeocoder({
  accessToken: mapboxgl.accessToken,
  placeholder: 'Search to location',
  bbox: [-76.09405517578125, 39.49211914385648, -74.32525634765625, 40.614734298694216],
  marker: false,
});

const popup = new Popup({
  closeButton: false,
  closeOnClick: false,
  anchor: 'left',
  offset: 25,
});

function MapboxMap() {
  const dispatch = useAppDispatch();
  const [searchParams, _setSearchParams] = useSearchParams();
  const [hoverId, _setHoverId] = useState<string>('');
  const [clickId, _setClickId] = useState<string>('');
  const [loaded, setLoaded] = useState(false);
  const sidebarFilters = useAppSelector((state) => state.data.sidebarFilters);

  const searchParamsRef = useRef(searchParams);
  const clickIdRef = useRef(clickId);
  const hoverIdRef = useRef(hoverId);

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

  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<Map>();

  const populateTractsFromMunicipalitySelection = async (geoid: string, munName: string) => {
    dispatch(setIsLoading(true));
    const tracts: IpdTractData[] = await getMunicipalityTractData(geoid);
    dispatch(setSelectedTractData(tracts));
    dispatch(setSelectedMunicipality(munName));
    dispatch(setIsLoading(false));
  };

  const populateTractsFromCountySelection = async (county: string) => {
    dispatch(setIsLoading(true));
    const tracts: IpdTractData[] = await getCountyTractData(county);
    dispatch(setSelectedTractData(tracts));
    dispatch(setIsLoading(false));
  };

  const populateCensusBreakdown = async (geoid: string) => {
    const breakdown = await getCensusBreakdown(geoid);
    if (breakdown) dispatch(setTractBreakdown(breakdown));
  };

  const closeSidebar = () => {
    dispatch(setSelectedContent(''));
  };

  //TODO: refacotr
  const handleRemoveSelection = () => {
    const mapboxMap = map.current;
    if (!mapboxMap) return;
    setClickId('');
    dispatch(setSelectedTractData([]));
    mapboxMap.removeFeatureState({
      source: 'ipd',
    });
    mapboxMap.removeFeatureState({
      source: 'boundaries',
      sourceLayer: 'municipalities',
    });
    mapboxMap.removeFeatureState({
      source: 'boundaries',
      sourceLayer: 'county',
    });
    mapboxMap.setLayoutProperty('ipd-click', 'visibility', 'none');
    mapboxMap.setLayoutProperty('municipality-click', 'visibility', 'none');
    mapboxMap.setLayoutProperty('county-click', 'visibility', 'none');
    mapboxMap.fitBounds([
      [-76.09405517578125, 39.49211914385648],
      [-74.32525634765625, 40.614734298694216],
    ]);
    setSearchParams(new URLSearchParams());
    closeSidebar();
  };

  const resetFeatureStates = () => {
    const mapboxMap = map.current;
    if (!mapboxMap) return;
    mapboxMap.removeFeatureState({
      source: 'ipd',
    });
    mapboxMap.removeFeatureState({
      source: 'boundaries',
      sourceLayer: 'municipalities',
    });
    mapboxMap.removeFeatureState({
      source: 'boundaries',
      sourceLayer: 'county',
    });
  };

  const setHover = (hover: boolean, layer: string) => {
    const mapboxMap = map.current;
    if (!mapboxMap) return;

    const isDefaultLayer = layer === 'ipd-fill';

    mapboxMap.setFeatureState(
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
    const mapboxMap = map.current;
    if (!mapboxMap) return;

    mapboxMap.setFeatureState(
      {
        source: 'boundaries',
        sourceLayer: layer,
        id: id ? id : hoverIdRef.current,
      },
      { selected: selected },
    );

    if (layer === 'municipalities') {
      populateTractsFromMunicipalitySelection(properties.geoid, properties.name);
    } else {
      populateTractsFromCountySelection(properties.name);
    }
  };

  const populateDataFromTractSelection = (selected: boolean, properties: IpdTractData, id?: string) => {
    const mapboxMap = map.current;
    if (!mapboxMap) return;

    mapboxMap.setFeatureState(
      {
        source: 'ipd',
        id: id ? id : hoverIdRef.current,
      },
      { selected: selected },
    );

    populateCensusBreakdown(properties.geoid20);
    dispatch(setSelectedTractData([properties]));
  };

  const centerMap = (coordinates: LngLat[]) => {
    const mapboxMap = map.current;
    if (!mapboxMap) return;

    const bounds = coordinates.reduce(
      function (bounds: LngLatBounds, coord: LngLat) {
        return bounds.extend(coord);
      },
      new mapboxgl.LngLatBounds(coordinates[0], coordinates[0]),
    );

    mapboxMap.fitBounds(bounds, {
      padding: 160,
      maxZoom: 12,
    });
  };

  const setMapFromUrlParams = () => {
    const mapboxMap = map.current;
    if (!mapboxMap || loaded || searchParams.size === 0) return;
    mapboxMap.scrollZoom.enable();
    mapboxMap.dragPan.enable();
    const lng = searchParams.get('lng') + '';
    const lat = searchParams.get('lat') + '';
    const id = searchParams.get('id');

    if (id) setHoverId(id);
    const lnglat = new LngLat(parseFloat(lng), parseFloat(lat));
    const point = mapboxMap.project(lnglat);

    mapboxMap.fire('click', {
      latLng: lnglat,
      point: point,
      orignalEvent: {},
    });

    setLoaded(true);
  };

  const hoverGeoFill = (e: MouseEvent, layer: SourceLayerOptions) => {
    if (!e.features) return;
    const mapboxMap = map.current;
    if (!mapboxMap) return;

    mapboxMap.getCanvas().style.cursor = 'pointer';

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
      popup.setLngLat(e.lngLat.wrap()).setHTML(tooltipHTML).addTo(mapboxMap);
    }
  };

  // When the mouse leaves the state-fill layer, update the feature state of the
  // previously hovered feature.
  const leaveGeoFill = (layer: string) => {
    if (!map) return;
    const mapboxMap = map.current;
    if (!mapboxMap) return;

    mapboxMap.getCanvas().style.cursor = '';
    popup.remove();

    if (hoverIdRef.current.length) {
      setHover(false, layer);
    }

    setHoverId('');
  };

  const clickFill = (e: MouseEvent, layer: SourceLayerOptions) => {
    if (!e.features?.length) return;
    const mapboxMap = map.current;
    if (!mapboxMap) return;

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
    mapboxMap.setLayoutProperty(layerId, 'visibility', 'visible');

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
    if (!mapContainer.current) {
      return;
    }

    const noParams = searchParams.size === 0;

    map.current = new Map({
      container: mapContainer.current,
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

    const mapboxMap = map.current;

    mapboxMap.on('load', () => {
      mapboxMap.addControl(geocoder, 'top-right');
      mapboxMap.addControl(new NavigationControl());
      // mapboxMap.addControl(new CustomNavigationControl());

      const paramLayer = searchParams.get('layer') as SourceLayerOptions;
      const initialIndicator = searchParams.get('indicator') as IndicatorIds
      if (
        (paramLayer === 'municipalities' || paramLayer === 'county') &&
        sidebarFilters.selectedMapOptionPrevious === ''
      ) {
        dispatch(setSelectedMapOption(sourceLayerMapOptionMap[paramLayer]));
      }

      if (initialIndicator) {
        dispatch(setSelectedIndicator(initialIndicator))
      }
      const layers = getLayers(paramLayer ? paramLayer : 'ipd-fill', initialIndicator);

      for (const source in sources) mapboxMap.addSource(source, sources[source]);
      for (const layer in layers) {
        const beforeId = layers[layer].type === 'fill' ? 'waterway-shadow' : 'road-label'
        mapboxMap.addLayer(layers[layer], beforeId);
      }

      const all = mapboxMap.getStyle().layers;

      console.log(all)
      const currentStyle = mapboxMap.getStyle();
      console.log(currentStyle)
      mapboxMap.setLayoutProperty('settlement-minor-label', 'text-field', [
        'format',
        ['get', 'name'],
        {
          'text-halo-width': 0
        },
      ])

      mapboxMap.setLayoutProperty('settlement-subdivision-label', 'text-field', [
        'format',
        ['get', 'name'],
        {
          'text-color': 'blue',
        },
      ])

      mapboxMap.on('mousemove', 'ipd-fill', (e) => hoverGeoFill(e, 'ipd-fill'));
      mapboxMap.on('mouseleave', 'ipd-fill', () => leaveGeoFill('ipd-fill'));
      mapboxMap.on('mousemove', 'municipality-fill', (e) => hoverGeoFill(e, 'municipalities'));
      mapboxMap.on('mouseleave', 'municipality-fill', () => leaveGeoFill('municipalities'));
      mapboxMap.on('mousemove', 'county-fill', (e) => hoverGeoFill(e, 'county'));
      mapboxMap.on('mouseleave', 'county-fill', () => leaveGeoFill('county'));
      mapboxMap.on('click', 'ipd-fill', (e) => clickFill(e, 'ipd-fill'));
      mapboxMap.on('click', 'municipality-fill', (e) => clickFill(e, 'municipalities'));
      mapboxMap.on('click', 'county-fill', (e) => clickFill(e, 'county'));
      mapboxMap.once('idle', () => setMapFromUrlParams());
    });

    // mapboxMap.on('idle', () => {
    //   const spinner = mapboxMap.getContainer().querySelector('.lds-ring');
    //   spinner?.classList.remove('lds-ring-active');
    // });
  }, []);

  const updateLayerVisibilityForIndicatorChange = useCallback(() => {
    if (!map.current) return;
    if (sidebarFilters.selectedIndicatorPrevious === '') return;

    const mapboxMap = map.current;
    mapboxMap.setLayoutProperty(sidebarFilters.selectedIndicatorPrevious, 'visibility', 'none');
    mapboxMap.setLayoutProperty(sidebarFilters.selectedIndicator, 'visibility', 'visible');
  }, [map, sidebarFilters.selectedIndicatorPrevious, sidebarFilters.selectedIndicator]);

  const updateMapForSelectionChange = useCallback(() => {
    if (!map.current) return;

    const previousMapOption = sidebarFilters.selectedMapOptionPrevious;
    if (previousMapOption === '') return;

    const mapboxMap = map.current;
    mapboxMap.setLayoutProperty(mapOptionLayerMap[previousMapOption], 'visibility', 'none');
    mapboxMap.setLayoutProperty(mapOptionLayerMap[sidebarFilters.selectedMapOption], 'visibility', 'visible');
    mapboxMap.setLayoutProperty(mapOptionLayerMap[previousMapOption].split('-')[0] + '-click', 'visibility', 'none');

    const previousDefaultLayer = sidebarFilters.selectedMapOptionPrevious === 'Census Tracts';

    mapboxMap.removeFeatureState({
      source: previousDefaultLayer ? 'ipd' : 'boundaries',
      ...(!previousDefaultLayer && {
        sourceLayer: sidebarFilters.selectedMapOptionPrevious === 'Municipalities' ? 'municipalities' : 'county',
      }),
    });
  }, [map, sidebarFilters.selectedMapOption, sidebarFilters.selectedMapOptionPrevious]);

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
      <Box ref={mapContainer} flex={1} />
    </>
  );
}

export default MapboxMap;
