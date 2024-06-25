import { Page, Document, StyleSheet } from '@react-pdf/renderer';
import IndicatorChartGrid from '../DataContent/IndicatorChartGrid';
import { IpdTractData } from '../../types';
import { forwardRef, useRef } from 'react';
import React from 'react';
import PrintButton from './PrintButton';
import ReactToPrint, { useReactToPrint } from 'react-to-print';
import { Box, Button, Typography, styled } from '@mui/material';
import PrintIcon from '@mui/icons-material/Print';
import { useAppSelector } from '../../redux/hooks';
import TractTableGroup from '../DataContent/TractTableGroup';
import '../../index.css';
import TractSummary from '../DataContent/TractSummary';
// Create styles

const StyledPrintButton = styled(Button)(({ theme }) => ({
  marginRight: 12,
  backgroundColor: theme.palette.secondary.light,
  '&:hover': {
    background: theme.palette.primary.light,
  },
  paddingLeft: 12,
}));

const ComponentToPrint = React.forwardRef((props, ref) => {
  const tractData = useAppSelector((state) => state.data.selectedTractData);
  if (tractData.length === 0) return <></>;
  return (
    <Box ref={ref} className="print-container" margin={0} padding={0}>
      <TractSummary tractData={tractData[0]} />
      <IndicatorChartGrid tractData={tractData} expandable={false} />
      <div className="page-break" />
      <TractTableGroup tractData={tractData} />
    </Box>
  );
});

// Create Document Component
const PrintComponent = () => {
  const componentRef = useRef();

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
