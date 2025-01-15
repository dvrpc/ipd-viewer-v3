import { Button, Typography, styled, useMediaQuery } from '@mui/material';
import theme from '../../theme';

const StyledButton = styled(Button)(({ theme }) => ({
  marginRight: 12,
  backgroundColor: theme.palette.primary.light,
  '&:hover': {
    background: theme.palette.primary.main,
  },
  paddingLeft: 12,
  minWidth: '52px',
}));

interface Props {
  title: string;
  icon: JSX.Element;
  disabled: boolean;
  handleClick: () => void;
}
function ExportButton(props: Props) {
  const { title, icon, disabled, handleClick } = props;
  const reduceSize = useMediaQuery(theme.breakpoints.down('lg'));

  return (
    <StyledButton variant="contained" onClick={handleClick} disabled={disabled} aria-label={title}>
      {icon}
      {!reduceSize && (
        <Typography marginLeft={1} variant="body1">
          {title}
        </Typography>
      )}
    </StyledButton>
  );
}

export default ExportButton;
