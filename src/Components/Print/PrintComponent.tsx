import { useReactToPrint } from 'react-to-print';
import { Button, Typography, styled } from '@mui/material';
import PrintIcon from '@mui/icons-material/Print';
import { ComponentToPrint } from './ComponentToPrint';
import { useRef } from 'react';
// Create styles

const StyledPrintButton = styled(Button)(({ theme }) => ({
  marginRight: 12,
  backgroundColor: theme.palette.secondary.light,
  '&:hover': {
    background: theme.palette.primary.light,
  },
  paddingLeft: 12,
}));

// Create Document Component
const PrintComponent = () => {
  const componentRef = useRef<HTMLDivElement>(null);

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  return (
    <>
      {/* button to trigger printing of target component */}
      <StyledPrintButton variant="contained" onClick={handlePrint}>
        <PrintIcon />
        <Typography marginLeft={1} variant="body1">
          Print
        </Typography>
      </StyledPrintButton>

      {/* component to be printed */}
      <div style={{ display: 'none' }}>
        <ComponentToPrint ref={componentRef} />
      </div>
    </>
  );
};

export default PrintComponent;
