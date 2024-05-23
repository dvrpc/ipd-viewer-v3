import { Box, FormControlLabel, Radio, RadioGroup } from "@mui/material";
import { useAppSelector } from "../../redux/hooks";
import { IndicatorOptions } from "../../types";

const radioOptions : IndicatorOptions[] = [
    "Youth",
    "Older Adults",
    "Female",
    "Racial Minority",
    "Ethnic Minority",
    "Foreign-Born",
    "Limited English Proficiency (LEP)",
    "Disabled",
    "Low Income"
]

function IndicatorRadioGroup() {
  const selectedIndicator = useAppSelector(state => state.sidebar.selectedIndicator)

  return (
    <Box paddingLeft={2}>
      <RadioGroup
        aria-labelledby="demo-radio-buttons-group-label"
        defaultValue={selectedIndicator}
        name="radio-buttons-group"
      >
        {radioOptions.map(option => <FormControlLabel value={option} control={<Radio />} label={option} />)}
      </RadioGroup>
    </Box>

  );
}

export default IndicatorRadioGroup;
