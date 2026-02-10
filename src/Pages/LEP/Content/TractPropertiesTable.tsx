import { Paper, Table, TableBody, TableCell, TableContainer, TableRow, styled } from '@mui/material';
import { LepProperties } from '../types';
import { excludedVariables, variableLabelMap } from '../consts';

interface Props {
  properties: LepProperties;
}

const StyledTableContainer = styled(TableContainer)({
  maxHeight: '100%',
  overflow: 'auto',
});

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

function displayValue(key: string, value: string | number): string {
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

  const entries = Object.entries(properties);

  return (
    <Paper>
      <StyledTableContainer>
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
                  <StyledTableCell align="right">{displayValue(key, value)}</StyledTableCell>
                </StyledTableRow>
              );
            })}
          </TableBody>
        </Table>
      </StyledTableContainer>
    </Paper>
  );
}

export default TractPropertiesTable;
