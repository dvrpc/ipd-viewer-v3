import { Box, Card, Paper, Typography, styled } from '@mui/material';
import { HEADER_HEIGHT, NAVIGATOR_WIDTH } from '../consts';

export const StyledBlogContainer = styled(Box)(({ theme }) => ({
  [theme.breakpoints.up('md')]: {
    maxWidth: `calc(100% - ${NAVIGATOR_WIDTH + 96}px)`,
    left: theme.spacing(6)
  },
  position: 'relative',
  backgroundColor: '#F0F0F0',
  display: 'flex',
  justifyContent: 'center',
}));

export const StyledBlogWrapper = styled(Box)(({ theme }) => ({
  [theme.breakpoints.up('md')]: {
    marginTop: 44,
    top: 32,

  },

  position: 'relative',
  display: 'inline-block',
  alignItems: 'center',
  flexDirection: 'column',
  paddingBottom: theme.spacing(4),
  backgroundColor: '#F0F0F0',
}));

export const BlogPaper = styled(Paper)(({ theme }) => ({

  position: 'relative',
  maxWidth: 1000,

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

export const StyledBlogNavigator = styled(Card)(({ theme }) => ({
  [theme.breakpoints.up('md')]: {
    position: 'sticky',
    float: 'left',
    width: NAVIGATOR_WIDTH,
    top: HEADER_HEIGHT + 32,
    left: theme.spacing(4).valueOf(),
    maxHeight: `calc(100vh - ${HEADER_HEIGHT + 96}px)`,
    padding: theme.spacing(2),

  },
  [theme.breakpoints.down('md')]: {
    width: '100%',
    marginTop: HEADER_HEIGHT
  },
  overflowY: 'auto',
  zIndex: 1,
  paddingBottom: theme.spacing(4),
  overflow: 'auto'
}));

export const StyledSectionTitle = styled(Typography)(({ theme }) => ({
  fontSize: '22px',
  fontWeight: 700,
  textAlign: 'left',
  marginLeft: theme.spacing(3),
  marginTop: theme.spacing(1),
  color: theme.palette.secondary.dark
}));

export const ScrollableDataContent = styled(Box)(({ theme }) => ({
  ...theme.typography.body2,
  paddingLeft: 16,
  paddingRight: 16,
  paddingTop: 16,
  paddingBottom: 32,
  [theme.breakpoints.up('sm')]: {
    overflowY: 'auto',
  },
  [theme.breakpoints.down('sm')]: {
    background: 'white',
  },
}));