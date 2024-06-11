import {
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  styled,
  Card,
  tableCellClasses,
} from '@mui/material';
import { IndicatorPercentages, IpdTractData, SummaryByIndicator } from '../../types';
import { indicatorAbbreviationsMap } from '../../consts';
import _summaryByIndicator from '../../assets/json/summaryByIndicator.json';

const summaryByIndicator: SummaryByIndicator = _summaryByIndicator;

interface Props {
  tractData: IpdTractData;
}

const TableContainerCard = styled(Card)({
  marginTop: '8px',
  marginBottom: '8px',
});

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.primary.dark,
    color: theme.palette.common.white,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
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

const classificationColors = ['#ffffcc', '#a1dab4', '#41b6c4', '#2c7fb8', '#253494', '#000000'];

const CIRCLE_RADIUS = 12;

function TractIndicatorTable(props: Props) {
  const { tractData } = props;

  const rows = Object.entries(indicatorAbbreviationsMap).map(([prefix, label]) => {
    const tractPctField = `${prefix}_pct` as keyof IpdTractData;
    const tractClassificationField = `${prefix}_class` as keyof IpdTractData;
    const tractValue = tractData[tractPctField] as number;
    const regionalAverage = summaryByIndicator['mean'][tractPctField as keyof IndicatorPercentages] as number;
    const diff = (tractValue - regionalAverage).toFixed(1);
    const tractScoreField = `${prefix}_score` as keyof IpdTractData;

    return {
      geoid: tractData.geoid20,
      indicator: label,
      tractValue: tractValue,
      regionalAverage: regionalAverage,
      diff: diff,
      classification: tractData[tractClassificationField],
      score: tractData[tractScoreField] as number,
    };
  });

  return (
    <TableContainer component={TableContainerCard}>
      <Table size="small">
        <TableHead>
          <StyledTableRow>
            <StyledTableCell>Indicator</StyledTableCell>
            <StyledTableCell align="right">This Community</StyledTableCell>
            <StyledTableCell align="right">Regional Average</StyledTableCell>
            <StyledTableCell align="right">Classification</StyledTableCell>
            <StyledTableCell />
          </StyledTableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <StyledTableRow key={row.indicator} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
              <StyledTableCell component="th" scope="row">
                {row.indicator}
              </StyledTableCell>
              <StyledTableCell align="right">
                <div>
                  <span>{`${row.tractValue}%`}</span>
                  {/* <span style={{ 'color': parseFloat(row.diff) < 0 ? 'red' : 'green' }}>{` (${row.diff})`}</span> */}
                </div>
              </StyledTableCell>
              <StyledTableCell align="right">{row.regionalAverage}</StyledTableCell>
              <StyledTableCell align="right">{row.classification}</StyledTableCell>
              <StyledTableCell>
                <svg width={CIRCLE_RADIUS * 2} height={CIRCLE_RADIUS * 2}>
                  <circle
                    r={CIRCLE_RADIUS}
                    cx={CIRCLE_RADIUS}
                    cy={CIRCLE_RADIUS}
                    fill={classificationColors[row.score]}
                  ></circle>
                </svg>
              </StyledTableCell>
            </StyledTableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default TractIndicatorTable;
