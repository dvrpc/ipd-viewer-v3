import { Box, Paper, styled } from '@mui/material';
import { Classifier } from '../../types';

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

const classiferColors = [
  "#FFFFCC",
  "#A1DAB4",
  "#41B6C4",
  "#2C7FB8",
  "#253494",
]

const classiferIndexMap = {
  'Well Below Average': 0,
  'Below Average': 1,
  'Average': 2,
  'Above Average': 3,
  'Well Above Average': 4,
}


function IndicatorSummary(props: Props) {
  const { category, value, countyAverage, regionalAverage, min, max, classifier } = props;

  const width = 300;
  const height = 75;
  const buffer = 25;
  const scaleEdgeLength = 10;
  const scaleWidth = width - (buffer * 2)
  const centerY = height / 2

  const valueX = (value * scaleWidth) / 100 + buffer
  const countyAverageX = (countyAverage * scaleWidth) / 100 + buffer
  const regionalAverageX = (regionalAverage * scaleWidth) / 100 + buffer

  const rectWidth = scaleWidth / 5;
  const rectHeight = 20;

  const classiferIndex = classiferIndexMap[classifier]

  return (
    <Item>
      <span>{category}</span>
      <br />
      <svg width={width} height={height}>
        <line x1={buffer} y1={centerY} x2={buffer} y2={centerY + scaleEdgeLength} stroke='black' strokeWidth={2} />
        <text textAnchor='middle' x={buffer} y={centerY + (scaleEdgeLength + 12)}>{`${min}%`}</text>
        <text textAnchor='middle' x={buffer} y={centerY + (scaleEdgeLength + 24)}>Min</text>

        <line x1={buffer} y1={centerY} x2={width - buffer} y2={centerY} stroke='black' strokeWidth={2} />
        <line x1={width - buffer} y1={centerY} x2={width - buffer} y2={centerY + scaleEdgeLength} stroke='black' strokeWidth={2} />
        <text textAnchor='middle' x={width - buffer} y={centerY + (scaleEdgeLength + 12)}>{`${max}%`}</text>
        <text textAnchor='middle' x={width - buffer} y={centerY + (scaleEdgeLength + 24)}>Max</text>

        <circle cx={valueX} cy={centerY} r={8} />
        <text textAnchor='middle' x={valueX} y={centerY - 12}>{`${value}%`}</text>
        <line x1={regionalAverageX} x2={regionalAverageX} y1={centerY - 5} y2={centerY + 5} stroke='gray' strokeWidth={2} />
        <text textAnchor='middle' x={regionalAverageX} y={centerY + 20}>{`${regionalAverage}%`}</text>

      </svg>
      <br />
      <svg width={width} height={50}>
        {
          [...Array(5).keys()].map(i => {
            return (
              <>
                <rect
                  width={rectWidth}
                  height={rectHeight}
                  x={rectWidth * i + buffer}
                  y={5}
                  fill={i === classiferIndex ? classiferColors[i] : 'white'}
                  stroke='black'
                  strokeWidth={1}
                />
                {
                  i === classiferIndex && <text textAnchor='middle' x={width / 2} y={rectHeight + 20}>{classifier}</text>
                }
              </>
            )

          })
        }

      </svg>
      {/* <span style={{ fontSize: 32, fontWeight: 'bold' }}>{`${value
        }%`}</span>
      <br />
      <span>{`County: ${countyAverage}% | Regional: ${regionalAverage
        }%`}</span> */}
    </Item>
  );
}

export default IndicatorSummary;
