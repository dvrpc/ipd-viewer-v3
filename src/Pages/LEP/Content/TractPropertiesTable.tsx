import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, styled } from '@mui/material';
import { LepProperties } from '../types';
import { excludedVariables, variableLabelMap } from '../consts';

interface Props {
  properties: LepProperties;
}

const StyledTableContainer = styled(TableContainer)(({ theme }) => ({
  maxHeight: '100%',
  overflow: 'auto',

}));

const StyledTableHead = styled(TableHead)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  '& .MuiTableCell-head': {
    color: theme.palette.common.white,
    fontWeight: 'bold',
    padding: '8px',
    fontSize: '0.875rem',
  },
}));

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  padding: '8px',
  fontSize: '0.875rem',
  borderBottom: `1px solid ${theme.palette.divider}`,
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  '&:nth-of-type(odd)': {
    backgroundColor: theme.palette.action.hover,
  },
  '&:hover': {
    backgroundColor: theme.palette.action.selected,
  },
}));

function displayValue(key: string, value: any): string {
  if (key === 'tract') {
    return 'Census Tract: ' + String(value);
  }
  if (key === 'state') {
    if (value === '34') {
      return 'NJ';
    } else {
      return 'PA';
    }
  }
  if (key === 'public_use_microdata_area') {
    return 'PUMA: ' + String(value);
  }
  if (key.endsWith('_5p')) {
    return value === 1 ? 'Yes' : 'No';
  }
  if (typeof value === 'number') {
    return value.toLocaleString();
  }
  return String(value);
}
function TractPropertiesTable(props: Props) {
  const { properties } = props;

  // Filter out null/undefined values and sort keys
  const entries = Object.entries(properties)
    .filter(([_, value]) => value !== null && value !== undefined && value !== '')
    .sort(([keyA], [keyB]) => keyA.localeCompare(keyB));

  return (
    <StyledTableContainer component={Paper}>
      <Table stickyHeader size="small">

        <TableBody>
          {entries.map(([key, value]) => {
            if (excludedVariables.has(key)) {
              return <></>;
            }
            return (
              <StyledTableRow key={key}>
                <StyledTableCell component="th" scope="row">
                  {variableLabelMap[key] || key}
                </StyledTableCell>
                <StyledTableCell align="right">
                  {displayValue(key, value)}
                </StyledTableCell>
              </StyledTableRow>
            )
          })}
        </TableBody>
      </Table>
    </StyledTableContainer>
  );
}

export default TractPropertiesTable;
