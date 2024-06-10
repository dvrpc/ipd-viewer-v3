import { Box, Button, ButtonGroup, FormControlLabel, Switch, ToggleButton, ToggleButtonGroup } from "@mui/material";
import { HEADER_HEIGHT } from "../../consts";
import BarChartIcon from '@mui/icons-material/BarChart';
import TableChartIcon from '@mui/icons-material/TableChart';

interface Props {
    handleToggle: () => void;
    value: string;
    untoggleable: boolean;
}
function ViewSwitch(props: Props) {
    const { handleToggle, value, untoggleable } = props;

    return (
        <Box position='fixed' right={0} top={HEADER_HEIGHT} zIndex={3}>
            <ToggleButtonGroup
                value={value}
                exclusive
                disabled={untoggleable}
                onChange={handleToggle}
            >
                <ToggleButton value="chart">
                    <BarChartIcon />
                </ToggleButton>
                <ToggleButton value="table">
                    <TableChartIcon />
                </ToggleButton>
            </ToggleButtonGroup>
        </Box>
    )
}

export default ViewSwitch;