import { Button, Typography, styled } from '@mui/material';
import PrintIcon from '@mui/icons-material/Print';

const StyledPrintButton = styled(Button)(({ theme }) => ({
  marginRight: 12,
  backgroundColor: theme.palette.secondary.light,
  '&:hover': {
    background: theme.palette.primary.light,
  },
  paddingLeft: 12,
}));

interface Props {
  handlePrint: UseReactToPrintHookReturn;
}
function PrintButton(props: Props) {
  const { handlePrint } = props;
  // const handleDownload = async () => {
  //   console.log('print');
  //   const blob = await pdf(<PrintContent tractData={tractData} />).toBlob();

  //   saveAs(blob, 'output.pdf');
  // };

  return (
    <StyledPrintButton variant="contained" onClick={handlePrint}>
      <PrintIcon />
      <Typography marginLeft={1} variant="body1">
        Print
      </Typography>
    </StyledPrintButton>
  );
}

export default PrintButton;
