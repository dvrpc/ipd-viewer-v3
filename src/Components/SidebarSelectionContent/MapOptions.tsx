
// import { Box, FormControlLabel, Radio, RadioGroup, Typography } from "@mui/material";
// import { useAppDispatch, useAppSelector } from "../../redux/hooks";
// import { MapOptions } from "../../types";
// import { setSelectedMapOption } from "../../redux/slices/sidebarSlice";


// const mapSelectionOptions: MapOptions[] = [
//     'Census Tracts',
//     'Municipalities',
//     'Counties'
// ]



// function MapOptions() {
//     const dispatch = useAppDispatch()
//     const selectedIndicator = useAppSelector(state => state.sidebar.selectedMapOption)


//     const handleSelect = (mapOption: MapOptions) => {
//         dispatch(setSelectedMapOption(mapOption))
//     }

//     return (
//         <Box paddingLeft={2}>
//             <RadioGroup
//                 aria-labelledby="demo-radio-buttons-group-label"
//                 defaultValue={selectedIndicator}
//                 name="radio-buttons-group"
//             >
//                 {mapSelectionOptions.map((mapOption) => {
//                     return (
//                         <FormControlLabel
//                             label={mapOption}
//                             value={mapOption}
//                             control={
//                                 <Radio onClick={() => handleSelect(mapOption as MapOptions)} />
//                             }
//                         />
//                     )
//                 }
//                 )
//                 }
//             </RadioGroup>
//         </Box>
//     )
// }

// export default MapOptions;