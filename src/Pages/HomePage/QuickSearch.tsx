import { Autocomplete, TextField } from "@mui/material";
import _municipalityList from '../../assets/json/municipalityCentroids.json';
import { CentroidList } from "../../types";

const municipalityCentroids: CentroidList = _municipalityList;
const options = Object.entries(municipalityCentroids).map(centroid => {
    function toTitleCase(phrase: string) {
        return phrase
            .toLowerCase()
            .split(' ')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    };

    return {
        label: toTitleCase(centroid[1].name + ' - ' + centroid[1].co_name),
        id: centroid[0]
    }
}).sort((a, b) => a.label.localeCompare(b.label))

function QuickSearch() {

    const handleSelect = (event: React.SyntheticEvent, value: { label: string, value: number }) => {
        console.log(value)
    }
    return (
        <Autocomplete
            disablePortal
            options={options}
            sx={{ width: 300 }}
            renderInput={(params) => <TextField {...params} label="Municipality" />}
            onChange={handleSelect}
        />
    )
}

export default QuickSearch;