import { Box, IconButton, Typography, styled } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

interface Props {
  handleClick: () => void;
}

const StyledIconButton = styled(IconButton)(({ theme }) => ({
  zIndex: 1,
  backgroundColor: 'white',
  width: '200px',
  height: '36px',
  boxShadow: '0 0 10px 2px rgba(0, 0, 0, 0.1)',
  borderRadius: '4px',
  display: 'flex',
  justifyContent: 'space-between',
  paddingLeft: '16px',
  paddingRight: '8px',
  '&:hover': {
    background: theme.palette.primary.light,
  },
}));

function RemoveSelectionPopup(props: Props) {
  const { handleClick } = props;
  return (
    <Box position="absolute" width={`60%`} top={10} display="flex" justifyContent="center">
      <StyledIconButton onClick={handleClick}>
        <Typography variant="body1">Remove Selection</Typography>
        <CloseIcon />
      </StyledIconButton>
    </Box>
  );
}

export default RemoveSelectionPopup;
