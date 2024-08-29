import { useSearchParams } from 'react-router-dom';
import { decodeSearchParams, encodeSearchParams } from '../Pages/Dashboard/Map/utils';
import { UrlParams } from '../types';

function useUrlParams(): [UrlParams, (params: UrlParams) => void] {
  const [searchParams, setSearchParams] = useSearchParams();

  function setUrlParams(params: UrlParams) {
    const { lat, lng, layer, id, indicator } = params;

    if (!lat && !lng && !layer && !id && !indicator) {
      setSearchParams({});
    } else {
      const newSearchParams = encodeSearchParams({
        ...decodeSearchParams(searchParams),
        ...(lat && { lat: lat }),
        ...(lng && { lng: lng }),
        ...(layer && { layer: layer }),
        ...(id && { id: id }),
        ...(indicator && { indicator: indicator }),
      });
      setSearchParams(newSearchParams);
    }
  }

  const urlParams: UrlParams = {
    ...(searchParams.has('lat') && { lat: searchParams.get('lat') + '' }),
    ...(searchParams.has('lng') && { lng: searchParams.get('lng') + '' }),
    ...(searchParams.has('layer') && { layer: searchParams.get('layer') + '' }),
    ...(searchParams.has('id') && { id: searchParams.get('id') + '' }),
    ...(searchParams.has('indicator') && { indicator: searchParams.get('indicator') + '' }),
  };

  return [urlParams, setUrlParams];
}

export default useUrlParams;
