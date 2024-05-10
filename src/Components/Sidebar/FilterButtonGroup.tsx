import { List } from "@mui/material";
import FilterButton from "./FilterButton";
import { useState } from "react";

const initialButtonGroupState = {
    "Youth": false,
    "Older Adults": false,
    "Female": false,
    "Racial Minority": false,
    "Ethnic Minority": false,
    "Foreign-Born": false,
    "Limited English Proficiency (LEP)": false,
    "Disabled": false,
    "Low Income": false
}

function FilterButtonGroup() {
    const [buttons, setButtons] = useState(initialButtonGroupState)

    const updateButtonGroup = (indicator: string) => {
        setButtons({
            ...buttons,
            [indicator]: !buttons[indicator]
        })
    }

    return (
        <List>
            {
                Object.entries(buttons).map(([text, active]) => {
                    return (
                        <FilterButton
                            text={text}
                            active={active}
                            updateButtonGroup={updateButtonGroup}
                        />
                    )
                })
            }
        </List>
    )
}

export default FilterButtonGroup;