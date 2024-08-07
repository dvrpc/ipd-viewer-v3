import { Box, Card, Paper, Typography, styled } from '@mui/material';
import { HEADER_HEIGHT, NAVIGATOR_WIDTH } from '../consts';

export const StyledBlogContainer = styled(Box)({
  position: 'relative',
  left: NAVIGATOR_WIDTH + 64,
  maxWidth: `calc(100% - ${NAVIGATOR_WIDTH + 64}px)`,
  backgroundColor: '#F0F0F0',
  display: 'flex',
  justifyContent: 'center',
});

export const StyledBlogWrapper = styled(Box)(({ theme }) => ({
  position: 'relative',
  display: 'inline-block',
  alignItems: 'center',
  marginTop: theme.spacing(2),
  flexDirection: 'column',
  paddingBottom: theme.spacing(4),
  backgroundColor: '#F0F0F0',
  top: HEADER_HEIGHT,
}));

export const BlogPaper = styled(Paper)(({ theme }) => ({
  position: 'relative',
  maxWidth: 1000,
  marginLeft: theme.spacing(2),
  marginRight: theme.spacing(4),
  marginTop: theme.spacing(2),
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
  paddingBottom: theme.spacing(4),
  maxHeight: '75%',
  overflow: 'auto'
}));

export const StyledSectionTitle = styled(Typography)({
  fontSize: '22px',
  fontWeight: 700,
});
