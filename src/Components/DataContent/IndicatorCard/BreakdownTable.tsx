import { Paper, styled, Table, TableBody, TableCell, tableCellClasses, TableContainer, TableHead, TableRow } from "@mui/material";
import { CensusBreakdown, CensusTranslatedVariables } from "../../../types"

interface Props {
    censusBreakdown: CensusBreakdown;
    labelMap: Partial<Record<CensusTranslatedVariables, string>>
    totalPopulation: number;
}

const StyledTableCell = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
        backgroundColor: theme.palette.secondary.main,
        color: theme.palette.common.white,
        width: 90,
        textAlign: 'center',
        fontWeight: 700
    },
    [`&.${tableCellClasses.body}`]: {
        fontSize: 14,
        textAlign: 'center',
        padding: theme.spacing(1),
    },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
    '&:nth-of-type(odd)': {
        backgroundColor: theme.palette.action.hover,
    },
    // hide last border
    '&:last-child td, &:last-child th': {
        border: 0,
    },
}));

function BreakdownTable(props: Props) {
    const { censusBreakdown, labelMap, totalPopulation } = props;

    return (
        <TableContainer component={Paper} >
            <Table>
                <TableHead>
                    <TableRow>
                        <StyledTableCell>Label </StyledTableCell>
                        <StyledTableCell>Estimate</StyledTableCell>
                        <StyledTableCell>Percent</StyledTableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {Object.entries(labelMap).map(([field, label]) => {
                        const value = censusBreakdown[field as CensusTranslatedVariables]
                        const pct = (value / totalPopulation) * 100
                        return (
                            <StyledTableRow key={field}>
                                <StyledTableCell>{label}</StyledTableCell>
                                <StyledTableCell>{value}</StyledTableCell>
                                <StyledTableCell>{`${pct.toFixed(1)}%`}</StyledTableCell>
                            </StyledTableRow>
                        )
                    })}
                </TableBody>
            </Table>
        </TableContainer>
    )
}

export default BreakdownTable;