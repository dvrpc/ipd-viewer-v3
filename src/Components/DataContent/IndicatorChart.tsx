import { Box, Paper, Typography, styled } from '@mui/material';
import { Classifier } from '../../types';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

interface Props {
  category: string;
  value: number;
  countyAverage: number;
  regionalAverage: number;
  min: number;
  max: number;
  classifier: Classifier;
}

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: theme.palette.text.secondary,
}));

const classiferColors = ['#FFFFCC', '#A1DAB4', '#41B6C4', '#2C7FB8', '#253494'];

const classiferIndexMap = {
  'Well Below Average': 0,
  'Below Average': 1,
  Average: 2,
  'Above Average': 3,
  'Well Above Average': 4,
};

function IndicatorChart(props: Props) {
  const [divWidth, setDivWidth] = useState(0);
  const divRef = useRef(null);

  const { category, value, countyAverage, regionalAverage, min, max, classifier } = props;

  const width = divWidth;
  const height = 75;
  const buffer = 50;
  const scaleEdgeLength = 7;
  const scaleWidth = width - buffer * 2;
  const centerY = height / 2;

  const valueX = (value * scaleWidth) / 100 + buffer;
  const countyAverageX = (countyAverage * scaleWidth) / 100 + buffer;
  const regionalAverageX = (regionalAverage * scaleWidth) / 100 + buffer;

  const rectWidth = (width - 10) / 5;
  const rectHeight = 20;
  const strokeWidth = 1;

  const classiferIndex = classiferIndexMap[classifier];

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
    <Item>
      <div ref={divRef}></div>
      <Typography variant="h3">{category}</Typography>
      <svg width={width} height={height} style={{ transition: 'all 0.5s' }}>
        <line
          x1={buffer}
          y1={centerY - scaleEdgeLength}
          x2={buffer}
          y2={centerY + scaleEdgeLength}
          stroke="black"
          strokeWidth={strokeWidth}
        />
        <text textAnchor="end" x={buffer - 5} y={centerY}>{`${min}%`}</text>
        <text textAnchor="end" x={buffer - 5} y={centerY + 12}>
          Min
        </text>

        <line x1={buffer} y1={centerY} x2={width - buffer} y2={centerY} stroke="black" strokeWidth={strokeWidth} />
        <line
          x1={width - buffer}
          y1={centerY - scaleEdgeLength}
          x2={width - buffer}
          y2={centerY + scaleEdgeLength}
          stroke="black"
          strokeWidth={strokeWidth}
        />
        <text textAnchor="start" x={width - buffer + 5} y={centerY}>{`${max}%`}</text>
        <text textAnchor="start" x={width - buffer + 5} y={centerY + 12}>
          Max
        </text>

        <circle cx={valueX} cy={centerY} r={8} />
        <text textAnchor="middle" x={valueX} y={centerY - 12}>{`${value.toFixed(1)}%`}</text>
        <line
          x1={regionalAverageX}
          x2={regionalAverageX}
          y1={centerY - 5}
          y2={centerY + 5}
          stroke="gray"
          strokeWidth={strokeWidth}
        />
        <text textAnchor="middle" x={regionalAverageX} y={centerY + 20}>{`${regionalAverage}%`}</text>
      </svg>
      <br />
      <svg width={width} height={50}>
        {[...Array(5).keys()].map((i) => {
          return (
            <>
              <rect
                width={(width - 10) / 5}
                height={rectHeight}
                x={rectWidth * i + 5}
                y={5}
                fill={i === classiferIndex ? classiferColors[i] : 'white'}
                stroke="black"
                strokeWidth={1}
              />
              {i === classiferIndex && (
                <text textAnchor="middle" x={width / 2} y={rectHeight + 20}>
                  {classifier}
                </text>
              )}
            </>
          );
        })}
      </svg>
    </Item>
  );
}

export default IndicatorChart;
