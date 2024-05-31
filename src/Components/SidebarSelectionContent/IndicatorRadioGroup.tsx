import { Box, FormControlLabel, Radio, RadioGroup } from "@mui/material";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { IndicatorIds } from "../../types";
import { IndicatorOptionMap } from "../../consts";
import { setSelectedIndicator } from "../../redux/slices/sidebarSlice";


function IndicatorRadioGroup() {
  const dispatch = useAppDispatch()
  const selectedIndicator = useAppSelector(state => state.sidebar.selectedIndicator)

  const handleSelect = (id: IndicatorIds) => {
    dispatch(setSelectedIndicator(id))
  }


  return (
    <Box paddingLeft={2}>
      <RadioGroup
        aria-labelledby="demo-radio-buttons-group-label"
        defaultValue={selectedIndicator}
        name="radio-buttons-group"
      >
        {Object.entries(IndicatorOptionMap).map(([id, label]) => <FormControlLabel label={label} value={id} control={<Radio onClick={() => handleSelect(id as IndicatorIds)} />} />)}
      </RadioGroup>
    </Box>

  );
}

export default IndicatorRadioGroup;
