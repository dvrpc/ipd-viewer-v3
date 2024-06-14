import { Box, Card, Grid, Paper, Typography, styled } from '@mui/material';
import { Classifier, IndicatorIds } from '../../../types';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import IndicatorScale from './IndicatorScale';
import IndicatorClassifierBuckets from './IndicatorClassifierBuckets';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';

interface Props {
  index: number;
  isLast: boolean;
  category: string;
  value: number;
  countyAverage: number;
  regionalAverage: number;
  min: number;
  max: number;
  classifier: Classifier;
  expanded: boolean;
  toggleExpand: (index: number) => void;
}

const Item = styled(Card, {
  shouldForwardProp: (prop) => prop !== 'expanded',
})(({ theme, expanded }) => ({
  ...theme.typography.body2,
  backgroundColor: expanded ? theme.palette.secondary.light : 'white',
  padding: theme.spacing(1),
  textAlign: 'center',
  color: theme.palette.text.secondary,
}));

const ExpandDropdown = styled(Box)(({ theme }) => ({
  borderTop: '1px solid rgba(0, 0, 0, 0.12)',
  position: 'relative',
  bottom: 0,
  height: 25,
  margin: -8,
  alignItems: 'center',
  borderRadius: '0px 0px 4px 4px',
  '&:hover': {
    background: theme.palette.primary.light,
  },
}));

function IndicatorCard(props: Props) {
  const [divWidth, setDivWidth] = useState(0);
  const divRef = useRef(null);

  const {
    index,
    isLast,
    category,
    value,
    countyAverage,
    regionalAverage,
    min,
    max,
    classifier,
    expanded,
    toggleExpand,
  } = props;

  const width = divWidth;
  const buffer = 50;

  useEffect(() => {
    if (!divRef.current) return;

    const getWidth = () => {
      setDivWidth(divRef.current.offsetWidth);
    };
    getWidth();
    window.addEventListener('resize', getWidth);

    return () => window.removeEventListener('resize', getWidth);
  }, []);

  return (
    <Grid item xs={6} {...(isLast ? { margin: 'auto' } : {})}>
      <Item expanded={expanded}>
        <div ref={divRef}></div>
        <Typography variant="h3">{category}</Typography>
        <IndicatorScale width={width} value={value} regionalAverage={regionalAverage} min={min} max={max} />
        <br />
        <IndicatorClassifierBuckets width={width} classifier={classifier} />
        <ExpandDropdown onClick={() => toggleExpand(index)}>
          {expanded ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
        </ExpandDropdown>
      </Item>
    </Grid>
  );
}

export default IndicatorCard;
