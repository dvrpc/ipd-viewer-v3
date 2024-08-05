import { Box, Button, Card, Paper, styled } from '@mui/material';
import { HEADER_HEIGHT, NAVIGATOR_WIDTH } from '../consts';

export const StyledBlogContainer = styled(Box)({
  position: 'relative',
  display: 'flex',
  left: NAVIGATOR_WIDTH + 64,
  width: '100%',
  backgroundColor: '#F0F0F0',
});

export const StyledBlogWrapper = styled(Box)(({ theme }) => ({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  marginTop: theme.spacing(2),
  flexDirection: 'column',
  gap: theme.spacing(2),
  paddingBottom: theme.spacing(4),
  width: `calc(100% - 464px)`,
  backgroundColor: '#F0F0F0',
  top: HEADER_HEIGHT,
}));

export const BlogPaper = styled(Paper)(({ theme }) => ({
  position: 'relative',
  maxWidth: 1000,
  marginLeft: theme.spacing(2),
  marginRight: theme.spacing(2),
  padding: theme.spacing(2),
  textAlign: 'center',
  scrollMarginTop: HEADER_HEIGHT,
}));

export const StyledParagraphWrapper = styled(Box)(({ theme }) => ({
  display: 'inline-block',
  textAlign: 'left',
  padding: theme.spacing(3),
}));

export const StyledCard = styled(Card)(({ theme }) => ({
  position: 'fixed',
  top: HEADER_HEIGHT + 32,
  width: NAVIGATOR_WIDTH,
  overflowY: 'auto',
  zIndex: 1,
  left: theme.spacing(4).valueOf(),
  padding: theme.spacing(2),
  paddingBottom: theme.spacing(4)
}));

export const StyledLinkButton = styled(Button)(({ theme }) => ({
  backgroundColor: theme.palette.secondary.light,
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
  width: '100%',
  paddingX: theme.spacing(4),
  gap: theme.spacing(2),
  alignItems: 'center',
}));

export const StyledLinkButtonTextWrapper = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  textAlign: 'left'
});
