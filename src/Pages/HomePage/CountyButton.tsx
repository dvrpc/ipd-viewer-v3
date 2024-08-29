import { Button, Typography, styled } from '@mui/material';
import { useNavigate } from 'react-router-dom';

interface Props {
  id: string;
  name: string;
  coords: number[];
}

const StyledButton = styled(Button)(({ theme }) => ({
  backgroundColor: theme.palette.secondary.light,
  color: 'white',
  fontWeight: 700,
  '&:hover': {
    background: theme.palette.primary.light,
    color: 'black',
  },
  width: '100%',
  height: '40px',
}));

function CountyButton(props: Props) {
  const { id, name, coords } = props;
  const navigate = useNavigate();

  const handleClick = () => {
    const url = `/map?lat=${coords[1]}&lng=${coords[0]}&layer=county&id=${id}`;
    navigate(url);
  };

  return (
    <StyledButton variant="contained" onClick={handleClick}>
      <Typography variant="body2" fontWeight={700}>
        {name}
      </Typography>
    </StyledButton>
  );
}

export default CountyButton;
