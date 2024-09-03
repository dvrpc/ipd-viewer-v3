import { Autocomplete, TextField } from '@mui/material';
import _municipalityList from '../../assets/json/municipalityCentroids.json';
import { CentroidList } from '../../types';
import { useNavigate } from 'react-router-dom';

const municipalityCentroids: CentroidList = _municipalityList;

const options = Object.entries(municipalityCentroids)
  .map((centroid) => {
    function toTitleCase(phrase: string) {
      return phrase
        .toLowerCase()
        .split(' ')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
    }

    return {
      label: toTitleCase(centroid[1].name + ' - ' + centroid[1].co_name),
      id: centroid[0],
    };
  })
  .sort((a, b) => a.label.localeCompare(b.label));

function QuickSearch() {
  const navigate = useNavigate();
  //?lat=40.137542380858946&lng=-75.46294611407974&layer=tract&id=42091206108
  const handleSelect = (_event: React.SyntheticEvent, input: { label: string; id: string } | null) => {
    if (!input) return;
    const centroid = municipalityCentroids[input.id];
    const url = `/map?lat=${centroid.coords[1]}&lng=${centroid.coords[0]}&layer=municipality&id=${input.id}`;
    navigate(url);
  };
  return (
    <Autocomplete
      disablePortal
      options={options}
      sx={{ width: '100%' }}
      renderInput={(params) => <TextField {...params} label="Municipality" />}
      onChange={handleSelect}
    />
  );
}

export default QuickSearch;
