import { Box, Card, Grid, Typography, styled, useMediaQuery } from '@mui/material';
import { Classifier } from '../../../../types';
import { useEffect, useRef, useState } from 'react';
import IndicatorScale from './IndicatorScale';
import IndicatorClassifierBuckets from './IndicatorClassifierBuckets';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import { shouldNotForwardPropsWithKeys } from '../../../../utils';
import theme from '../../../../theme';

type Props = {
  index: number;
  isLast: boolean;
  category: string;
  value: number;
  regionalAverage: number;
  min: number;
  max: number;
  classifier: Classifier;
  expandable: boolean;
  expanded: boolean;
  toggleExpand: (_index: number) => void;
};

type ItemProps = {
  expanded: boolean;
};

const Item = styled(Card, {
  shouldForwardProp: shouldNotForwardPropsWithKeys<ItemProps>(['expanded']),
})<ItemProps>(({ expanded, theme }) => ({
  ...theme.typography.body2,
  backgroundColor: expanded ? theme.palette.primary.light : 'white',
  padding: theme.spacing(1),
  textAlign: 'center',
  color: theme.palette.text.secondary,
}));

const PrintItem = styled(Box)(({ theme }) => ({
  border: '1px solid rgba(0, 0, 0, 0.12)',
  textAlign: 'center',
  color: theme.palette.text.secondary,
  padding: 4,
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
  const divRef = useRef<HTMLDivElement | null>(null);
  const fullRow = useMediaQuery(theme.breakpoints.down('lg'));

  const { index, isLast, category, value, regionalAverage, min, max, classifier, expandable, expanded, toggleExpand } =
    props;

  const width = expandable ? divWidth : 300;

  useEffect(() => {
    const getWidth = () => {
      if (!divRef.current) return;
      setDivWidth(divRef.current.offsetWidth);
    };

    getWidth();
    window.addEventListener('resize', getWidth);

    return () => window.removeEventListener('resize', getWidth);
  }, []);

  const content = (
    <>
      <div ref={divRef}></div>
      <Typography variant="h3">{category}</Typography>
      <IndicatorScale width={width} value={value} regionalAverage={regionalAverage} min={min} max={max} />
      <br />
      <IndicatorClassifierBuckets width={width} classifier={classifier} />
      {expandable && (
        <ExpandDropdown onClick={() => toggleExpand(index)}>
          {expanded ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
        </ExpandDropdown>
      )}
    </>
  );

  return (
    <Grid item xs={fullRow ? 12 : 6} {...(isLast ? { margin: 'auto' } : {})}>
      {expandable ? <Item expanded={expanded}>{content}</Item> : <PrintItem>{content}</PrintItem>}
    </Grid>
  );
}

export default IndicatorCard;
