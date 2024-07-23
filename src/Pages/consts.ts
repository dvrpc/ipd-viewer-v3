import { Box, Button, Card, Paper, styled } from '@mui/material';
import { HEADER_HEIGHT } from '../consts';

export const StyledBlogWrapper = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  marginTop: theme.spacing(2),
  flexDirection: 'column',
  gap: theme.spacing(2),
  paddingBottom: theme.spacing(4),
  position: 'relative',
  width: 'calc(100% - 400px)',
  left: 400,
  top: HEADER_HEIGHT,
}));

export const BlogPaper = styled(Paper)({
  maxWidth: 1000,
  width: '60%',
  padding: 16,
  textAlign: 'center',
  scrollMarginTop: HEADER_HEIGHT,
});

export const StyledParagraphWrapper = styled(Box)(({ theme }) => ({
  display: 'inline-block',
  textAlign: 'left',
  padding: theme.spacing(3),
}));

export const StyledCard = styled(Card)({
  position: 'fixed',
  top: HEADER_HEIGHT,
  height: `calc(100% - ${HEADER_HEIGHT}px)`,
  width: 400,
});

export const StyledLinkButton = styled(Button)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  color: 'white',
  '&:hover': {
    background: theme.palette.primary.light,
    color: 'black',
  },
  width: '100%',
  height: '80px',
}));

export const StyledLinkButtonWrapper = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  width: '100%',
  paddingX: theme.spacing(4),
  alignItems: 'center',
}));
