import { Box, FormControlLabel, Radio, RadioGroup } from "@mui/material";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { IndicatorIds } from "../../types";
import { IndicatorOptionMap } from "../../consts";
import { setSelectedIndicator } from "../../redux/slices/sidebarSlice";

// const radioOptions {
//     "youth": "Youth",
//     "older_adults": "Older Adults",
//     "female": "Female",
//     "racial_minority": "Racial Minority",
//     "ethnic_minority": "Ethnic Minority",
//     "foreign-born": "Foreign-Born",
//     "lep": "Limited English Proficiency (LEP)",
//     "disabled": "Disabled",
//     "low_income": "Low Income"
// }

// const ipdScoreFields = {
//   'disabled': 'd_score',
//   'ethnic_minority': 'em_score',
//   'female': 'f_score',
//   'foreign_born': 'fb_score',
//   'lep': 'le_score',
//   'low_income': 'li_score',
//   'older_adults': 'oa_score',
//   'racial_minority': 'rm_score',
//   'youth': 'y_score'
// };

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
        {Object.entries(IndicatorOptionMap).map(([id, label]) => <FormControlLabel label={label} value={id} control={<Radio onClick={() => handleSelect(id as IndicatorIds)}/>}/>)}
      </RadioGroup>
    </Box>

  );
}

export default IndicatorRadioGroup;
