import {
    VectorSource,
    AnyLayer,
    MapMouseEvent,
    MapboxGeoJSONFeature,
    EventData
} from 'mapbox-gl';

export interface SourceMap {
    [key: string]: VectorSource;
}

export interface LayerMap {
    [key: string]: AnyLayer;
}

export type MouseEvent = MapMouseEvent & {
    features?: MapboxGeoJSONFeature[];
} & EventData;
