import { Box, IconButton, Typography } from '@mui/material';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import { useAppSelector } from '../../../redux/hooks';
import { BASE_URL } from '../../../consts';

function PreviousSelection() {
  const previousUrl = useAppSelector((state) => state.data.previousUrl);

  return (
    <Box position="absolute" left={0} top={0} zIndex={3}>
      <IconButton href={BASE_URL + previousUrl}>
        <ArrowBackIosIcon />
        <Typography variant="body2">Previous Selection</Typography>
      </IconButton>
    </Box>
  );
}

export default PreviousSelection;
