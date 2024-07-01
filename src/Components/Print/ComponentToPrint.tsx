import { forwardRef } from "react";
import { useAppSelector } from "../../redux/hooks";
import { Box, Typography } from "@mui/material";
import TractSummary from "../DataContent/TractSummary";
import IndicatorChartGrid from "../DataContent/IndicatorChartGrid";
import '../../index.css';
import TractIndicatorTable from "../DataContent/TractIndicatorTable";

export const ComponentToPrint = forwardRef(function ComponentToPrint(props, ref) {
    const tractData = useAppSelector((state) => state.data.selectedTractData);
    if (tractData.length === 0) return <></>;
    return (
        <Box ref={ref} className="print-container" margin={0} padding={0}>
            <TractSummary tractData={tractData[0]} />
            <div className="page-break" />
            {tractData.length === 1 && <>
                <IndicatorChartGrid tractData={tractData} expandable={false} />
                <div className="page-break" />
            </>}
            {/* <TractTableGroup tractData={tractData} print={true} /> */}
            {tractData.map((tract, index) => (
                <>
                    <Box key={index + '_' + tract.geoid20} paddingBottom={1}>
                        <Box paddingX={1} display="flex" justifyContent="space-between">
                            <Box display="flex">
                                <Typography variant="h3" fontWeight={700}>
                                    {`${index + 1}/${tractData.length}`}&nbsp;
                                </Typography>
                                <Typography variant="h3">{`| Census Tract: ${tract.name}`}</Typography>
                            </Box>

                            <Typography variant="body1">{`Population: ${tract.tot_pp}`}</Typography>
                        </Box>
                        <TractIndicatorTable tractData={tract} />
                    </Box>
                    <div className="page-break" />
                </>
            ))}
        </Box>
    );
});