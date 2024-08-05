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
import { indicatorOptionMap } from '../../consts';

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

const indicatorOptions = Object.values(indicatorOptionMap).slice(0, -1);
function PopulationGroupRegularatoryGuidanceTable() {
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <StyledTableCell> Indicator </StyledTableCell>
            <StyledTableCell> EJ </StyledTableCell>
            <StyledTableCell> Title VI </StyledTableCell>
            <StyledTableCell> Additional nondiscrimination requirements from FTA/FHWA </StyledTableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {indicatorOptions.map((indicator) => (
            <StyledTableRow key={indicator.label}>
              <StyledTableCell>{indicator.label}</StyledTableCell>
              <StyledTableCell>{indicator.ej && <CheckIcon />}</StyledTableCell>
              <StyledTableCell>{indicator.title6 && <CheckIcon />}</StyledTableCell>
              <StyledTableCell>{indicator.additional && <CheckIcon />}</StyledTableCell>
            </StyledTableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default PopulationGroupRegularatoryGuidanceTable;
