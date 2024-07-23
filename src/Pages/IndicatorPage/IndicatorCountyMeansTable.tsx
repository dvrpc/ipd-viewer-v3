import {
  Table,
  TableCell,
  TableHead,
  TableRow,
  styled,
  tableCellClasses,
  TableBody,
  TableContainer,
  Paper,
} from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
import { indicatorAbbreviationsMap, indicatorOptionMap } from '../../consts';
import _meansByCounty from '../../assets/json/meansByCounty.json';
import { IndicatorPercentages, MeansByCounty } from '../../types';

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.primary.dark,
    color: theme.palette.common.white,
    width: 90,
    textAlign: 'center',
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
    fontWeight: 700,
  },
}));

interface Props {
  field: keyof IndicatorPercentages;
}

const meansByCounty: MeansByCounty = _meansByCounty;

function IndicatorCountyMeansTable(props: Props) {
  const { field } = props;
  const label = indicatorAbbreviationsMap[field.split('_')[0]];
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <StyledTableCell> Geography </StyledTableCell>
            <StyledTableCell>{`Average ${label} Percentage`}</StyledTableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {Object.entries(meansByCounty).map(([county, values]) => (
            <StyledTableRow>
              <StyledTableCell>{county}</StyledTableCell>
              <StyledTableCell>{`${values[field]}%`}</StyledTableCell>
            </StyledTableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default IndicatorCountyMeansTable;
