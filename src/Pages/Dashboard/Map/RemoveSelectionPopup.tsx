import { Box, IconButton, Typography, styled } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { HEADER_HEIGHT, SIDEBAR_WIDTH } from '../../../consts';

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
  [theme.breakpoints.down('md')]: {
    width: '165px',
  },
  [theme.breakpoints.down('sm')]: {
    height: '30px',
  },
  '&:hover': {
    background: theme.palette.primary.light,
  },
}));

const StyledRemoveSelectionContainer = styled(Box)(({ theme }) => ({
  position: 'absolute',
  width: '60%',
  top: 10,
  display: 'flex',
  [theme.breakpoints.up('xl')]: {
    justifyContent: 'center',
  },
  [theme.breakpoints.down('xl')]: {
    justifyContent: 'left',
    marginLeft: theme.spacing(1),
  },
  [theme.breakpoints.down('sm')]: {
    justifyContent: 'left',
    marginLeft: 74,
    marginTop: HEADER_HEIGHT,
  },
}));

function RemoveSelectionPopup(props: Props) {
  const { handleClick } = props;
  return (
    <StyledRemoveSelectionContainer>
      <StyledIconButton onClick={handleClick}>
        <Typography variant="body1">Remove Selection</Typography>
        <CloseIcon />
      </StyledIconButton>
    </StyledRemoveSelectionContainer>
  );
}

export default RemoveSelectionPopup;
