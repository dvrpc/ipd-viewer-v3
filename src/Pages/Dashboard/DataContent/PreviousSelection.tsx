import { Box, IconButton, Typography } from '@mui/material';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import { useAppSelector } from '../../../redux/hooks';

function PreviousSelection() {
  const previousUrl = useAppSelector((state) => state.data.previousUrl);

  return (
    <Box position="absolute" left={0} top={0} zIndex={3}>
      <IconButton href={previousUrl}>
        <ArrowBackIosIcon />
        <Typography variant="body2">Previous Selection</Typography>
      </IconButton>
    </Box>
  );
}

export default PreviousSelection;
