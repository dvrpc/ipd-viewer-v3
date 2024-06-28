import { forwardRef } from "react";
import { useAppSelector } from "../../redux/hooks";
import { Box } from "@mui/material";
import TractSummary from "../DataContent/TractSummary";
import IndicatorChartGrid from "../DataContent/IndicatorChartGrid";
import TractTableGroup from "../DataContent/TractTableGroup";
import '../../index.css';

export const ComponentToPrint = forwardRef(function ComponentToPrint(props, ref) {
    const tractData = useAppSelector((state) => state.data.selectedTractData);
    if (tractData.length === 0) return <></>;
    return (
        <Box ref={ref} className="print-container" margin={0} padding={0}>
            <TractSummary tractData={tractData[0]} />
            <div className="page-break" />

            <IndicatorChartGrid tractData={tractData} expandable={false} />
            <div className="page-break" />
            <TractTableGroup tractData={tractData} print={true} />
        </Box>
    );
});