import { Button, Typography, styled } from '@mui/material';

const StyledButton = styled(Button)(({ theme }) => ({
  marginRight: 12,
  backgroundColor: theme.palette.primary.light,
  '&:hover': {
    background: theme.palette.primary.main,
  },
  paddingLeft: 12,
}));

interface Props {
  title: string;
  icon: JSX.Element;
  disabled: boolean;
  handleClick: () => void;
}
function ExportButton(props: Props) {
  const { title, icon, disabled, handleClick } = props;

  return (
    <StyledButton variant="contained" onClick={handleClick} disabled={disabled}>
      {icon}
      <Typography marginLeft={1} variant="body1">
        {title}
      </Typography>
    </StyledButton>
  );
}

export default ExportButton;
