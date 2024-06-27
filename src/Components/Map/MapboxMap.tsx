import { useRef, useEffect, useState } from 'react';
import mapboxgl, { Map, MapBoxZoomEvent, NavigationControl, Popup } from 'mapbox-gl';
import { Box } from '@mui/material';
import { CustomNavigationControl } from './CustomNavigationControl';
import sources from './mapSources';
import getLayers from './mapLayers';
import { MouseEvent, IpdTractData } from '../../types';
import MapboxGeocoder from '@mapbox/mapbox-gl-geocoder';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { setIsLoading, setSelectedTractData, setTractBreakdown } from '../../redux/slices/dataSlice';
import { SIDEBAR_WIDTH, mapOptionLayerMap } from '../../consts';
import { getCountyTractData, getMunicipalityTractData } from './utils';
import { setSelectedMunicipality } from '../../redux/slices/sidebarSlice';
import RemoveSelectionPopup from './RemoveSelectionPopup';
import Legend from './Legend';
import { getCensusBreakdown } from '../../api/acs';
import { useSearchParams } from "react-router-dom";

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;

const layers = getLayers();

const geocoder = new MapboxGeocoder({
  accessToken: mapboxgl.accessToken,
  placeholder: 'Zoom to location',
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
  const sidebarFilters = useAppSelector((state) => state.sidebar);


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
    searchParamsRef.current = params
    _setSearchParams(params)
  }

  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<Map>();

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
  }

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
  }

  const setSelected = (selected: boolean, layer: string) => {
    const mapboxMap = map.current;
    if (!mapboxMap) return;

    const isDefaultLayer = layer === 'ipd-fill';

    mapboxMap.setFeatureState(
      {
        source: isDefaultLayer ? 'ipd' : 'boundaries',
        ...(!isDefaultLayer && { sourceLayer: layer }),
        id: hoverIdRef.current,
      },
      { selected: true },
    );
  }

  const centerMap = (coordinates: any) => {
    const mapboxMap = map.current;
    if (!mapboxMap) return;

    const bounds = coordinates.reduce(
      function (bounds: any, coord: any) {
        return bounds.extend(coord);
      },
      new mapboxgl.LngLatBounds(coordinates[0], coordinates[0]),
    );

    mapboxMap.fitBounds(bounds, {
      padding: 160,
      maxZoom: 12,
    });
  };

  useEffect(() => {
    if (!mapContainer.current) {
      return;
    }

    map.current = new Map({
      container: mapContainer.current,
      style: 'mapbox://styles/crvanpollard/clmqidmqj04uh01ma2mkla3yz',
      center: [-75.2273, 40.071],
      trackResize: true,
      bounds: [
        [-76.09405517578125, 39.49211914385648],
        [-74.32525634765625, 40.614734298694216],
      ],
    });

    const mapboxMap = map.current;

    if (Object.keys(searchParams).length > 0) {
      const id = searchParams.get('id')
      const lng = searchParams.get('lng')
      const lat = searchParams.get('lat')
      const zoom = searchParams.get('zoom')
    }

    const hoverGeoFill = (e: MouseEvent, layer: string) => {
      if (!e.features) return;

      mapboxMap.getCanvas().style.cursor = 'pointer';

      if (e.features.length > 0) {
        if (hoverIdRef.current) {
          setHover(false, layer)
        }

        setHoverId('' + e.features[0].id);
        setHover(true, layer)

        const ipdData = e.features[0].properties;
        if (!ipdData) return;
        const tooltipHTML = `<p>Municipality: ${ipdData.mun1}</p><p>Census Tract: ${ipdData.namelsad}</p>`;
        popup.setLngLat(e.lngLat.wrap()).setHTML(tooltipHTML).addTo(mapboxMap);
      }
    };

    // When the mouse leaves the state-fill layer, update the feature state of the
    // previously hovered feature.
    const leaveGeoFill = (layer: string) => {
      if (!map) return;

      mapboxMap.getCanvas().style.cursor = '';
      popup.remove();

      if (hoverIdRef.current.length) {
        setHover(false, layer)
      }

      setHoverId('');
    };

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



    const clickFill = (e: MouseEvent, layer: string) => {
      if (!e.features?.length) return;
      const isDefaultLayer = layer === 'ipd-fill';
      const feature = e.features[0];
      const properties = feature.properties as IpdTractData;
      const tractId: string = '' + feature.id;

      // @ts-expect-error: Type detected as geometry but oddly cannot see coordinates property
      centerMap(feature.geometry.coordinates[0]);

      // show/hide clicked fill
      const activeClicked = clickIdRef.current;

      if (activeClicked.length) {
        resetFeatureStates()
      }

      const layerId = isDefaultLayer ? 'ipd-click' : layer === 'municipalities' ? 'municipality-click' : 'county-click';
      mapboxMap.setLayoutProperty(layerId, 'visibility', 'visible');

      setSelected(true, layer)
      const newSearchParams = { 'id': tractId, ...searchParamsRef.current }
      setSearchParams(newSearchParams)
      setClickId(tractId);
      if (isDefaultLayer) {
        populateCensusBreakdown(properties.geoid20);
        dispatch(setSelectedTractData([properties]));
      } else if (layer === 'municipalities') {
        populateTractsFromMunicipalitySelection(properties.geoid, properties.name);
      } else {
        populateTractsFromCountySelection(properties.name);
      }
    };

    const handleZoom = () => {
      const center = mapboxMap.getCenter()

      const newSearchParams = {
        ...searchParamsRef.current,
        'lng': center.lng.toString(),
        'lat': center.lat.toString(),
        'zoom': mapboxMap.getZoom().toString()
      }

      setSearchParams(newSearchParams)
    }

    mapboxMap.on('load', () => {
      mapboxMap.addControl(geocoder, 'top-right');
      mapboxMap.addControl(new NavigationControl());
      // mapboxMap.addControl(new CustomNavigationControl());

      for (const source in sources) mapboxMap.addSource(source, sources[source]);
      for (const layer in layers) mapboxMap.addLayer(layers[layer], 'road-label');

      mapboxMap.on('mousemove', 'ipd-fill', (e) => hoverGeoFill(e, 'ipd-fill'));
      mapboxMap.on('mouseleave', 'ipd-fill', () => leaveGeoFill('ipd-fill'));
      mapboxMap.on('mousemove', 'municipality-fill', (e) => hoverGeoFill(e, 'municipalities'));
      mapboxMap.on('mouseleave', 'municipality-fill', () => leaveGeoFill('municipalities'));
      mapboxMap.on('mousemove', 'county-fill', (e) => hoverGeoFill(e, 'county'));
      mapboxMap.on('mouseleave', 'county-fill', () => leaveGeoFill('county'));
      mapboxMap.on('click', 'ipd-fill', (e) => clickFill(e, 'ipd-fill'));
      mapboxMap.on('click', 'municipality-fill', (e) => clickFill(e, 'municipalities'));
      mapboxMap.on('click', 'county-fill', (e) => clickFill(e, 'county'));
      mapboxMap.on('zoomend', () => handleZoom());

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
    mapboxMap.setLayoutProperty(sidebarFilters.selectedIndicatorPrevious, 'visibility', 'none');
    mapboxMap.setLayoutProperty(sidebarFilters.selectedIndicator, 'visibility', 'visible');
  }, [sidebarFilters.selectedIndicator]);

  useEffect(() => {
    if (!map.current) return;
    if (sidebarFilters.selectedMapOptionPrevious === '') return;

    const mapboxMap = map.current;
    mapboxMap.setLayoutProperty(mapOptionLayerMap[sidebarFilters.selectedMapOptionPrevious], 'visibility', 'none');
    mapboxMap.setLayoutProperty(mapOptionLayerMap[sidebarFilters.selectedMapOption], 'visibility', 'visible');
    mapboxMap.setLayoutProperty(
      mapOptionLayerMap[sidebarFilters.selectedMapOptionPrevious].split('-')[0] + '-click',
      'visibility',
      'none',
    );

    const previousDefaultLayer = sidebarFilters.selectedMapOptionPrevious === 'Census Tracts';

    mapboxMap.removeFeatureState({
      source: previousDefaultLayer ? 'ipd' : 'boundaries',
      ...(!previousDefaultLayer && {
        sourceLayer: sidebarFilters.selectedMapOptionPrevious === 'Municipalities' ? 'municipalities' : 'county',
      }),
    });
    // mapboxMap.setLayoutProperty(mapOptionLayerMap[sidebarFilters.selectedMapOption].split('-')[0] + '-click', 'visibility', 'visible')
  }, [sidebarFilters.selectedMapOption]);

  return (
    <>
      <Legend />
      {clickId && <RemoveSelectionPopup handleClick={handleRemoveSelection} />}
      <Box ref={mapContainer} flex={1} />
    </>
  );
}

export default MapboxMap;
