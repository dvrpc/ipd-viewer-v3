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
  Typography,
  Box,
} from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
import { indicatorOptionMap } from '../../consts';
import EJ from '../../assets/images/EJ.svg';
import VI from '../../assets/images/VI.svg';
import Additional from '../../assets/images/Additional.svg';

const CIRCLE_RADIUS = 12;

const ejIcon = <img src={EJ} alt="environmental justice icon" height={CIRCLE_RADIUS * 2} />;
const title6Icon = <img src={VI} alt="environmental justice icon" height={CIRCLE_RADIUS * 2} />;
const additionalIcon = <img src={Additional} alt="additional icon" height={CIRCLE_RADIUS * 2} />;

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.secondary.main,
    color: theme.palette.common.white,
    width: 90,
    textAlign: 'center',
    fontWeight: 700,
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

const indicatorOptions = Object.values(indicatorOptionMap)
  .slice(0, -1)
  .sort((a, b) => {
    let aCount = 0;
    let bCount = 0;
    if (a.label === 'People of Color') aCount += 1;
    if (a.ej) aCount += 3;
    if (a.title6) aCount += 2;
    if (b.ej) bCount += 3;
    if (b.title6) bCount += 2;
    if (b.label === 'People of Color') bCount += 1;

    return bCount - aCount;
  });
function PopulationGroupRegularatoryGuidanceTable() {
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <StyledTableCell> Indicator </StyledTableCell>
            <StyledTableCell>
              <Box display="flex" alignItems="center" gap={1} justifyContent="center">
                <Typography variant="body2" fontWeight={700}>
                  EJ
                </Typography>
                {ejIcon}
              </Box>
            </StyledTableCell>
            <StyledTableCell>
              <Box display="flex" alignItems="center" gap={1} justifyContent="center">
                <Typography variant="body2" fontWeight={700}>
                  Title VI
                </Typography>
                {title6Icon}
              </Box>
            </StyledTableCell>
            <StyledTableCell>
              <Box display="flex" alignItems="center" justifyContent="center">
                <Typography variant="body2" fontWeight={700}>
                  {' '}
                  Additional nondiscrimination requirements from FTA/FHWA{' '}
                </Typography>
                {additionalIcon}
              </Box>
            </StyledTableCell>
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
