import { TableContainer, Table, TableHead, TableRow, TableCell, TableBody, Paper } from "@mui/material";
import { IndicatorPercentages, IpdTractData, SummaryByIndicator } from "../../types";
import { indicatorAbbreviationsMap } from "../../consts";
import _summaryByIndicator from '../../assets/json/summaryByIndicator.json';

const summaryByIndicator: SummaryByIndicator = _summaryByIndicator;

interface Props {
    tractData: IpdTractData
}

function TractIndicatorTable(props: Props) {
    const { tractData } = props


    const rows = Object.entries(indicatorAbbreviationsMap).map(([prefix, label]) => {
        const tractPctField = `${prefix}_pct` as keyof IpdTractData
        const tractClassificationField = `${prefix}_class` as keyof IpdTractData

        return {
            geoid: tractData.geoid20,
            indicator: label,
            tractValue: tractData[tractPctField],
            regionalAverage: summaryByIndicator['mean'][tractPctField as keyof IndicatorPercentages],
            classification: tractData[tractClassificationField]
        }
    })


    return(
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} size="small">
        <TableHead>
          <TableRow>
            <TableCell>Indicator</TableCell>
            <TableCell align="right">This Community</TableCell>
            <TableCell align="right">Regional Average</TableCell>
            <TableCell align="right">Classification</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow
              key={row.indicator}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {row.indicator}
              </TableCell>
              <TableCell align="right">{row.tractValue}</TableCell>
              <TableCell align="right">{row.regionalAverage}</TableCell>
              <TableCell align="right">{row.classification}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
    )
}

export default TractIndicatorTable;